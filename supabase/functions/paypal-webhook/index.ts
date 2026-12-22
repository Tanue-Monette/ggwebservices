import {
  corsHeaders,
  getSupabaseAdmin,
  jsonResponse,
  verifyPayPalWebhookSignature,
} from '../_shared/paypal.ts'

type PayPalWebhookEvent = {
  event_type?: string
  resource?: {
    id?: string
    status?: string
    supplementary_data?: {
      related_ids?: {
        order_id?: string
      }
    }
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405)
  }

  try {
    const rawBody = await req.text()
    const verification = await verifyPayPalWebhookSignature(req.headers, rawBody)

    if (!verification.configured) {
      return jsonResponse(
        { error: 'PAYPAL_WEBHOOK_ID is not configured yet in Supabase secrets.' },
        503,
      )
    }

    if (!verification.valid) {
      return jsonResponse({ error: 'Invalid PayPal webhook signature' }, 401)
    }

    const event = JSON.parse(rawBody) as PayPalWebhookEvent
    const eventType = event.event_type ?? ''
    const captureId = event.resource?.id ?? null
    const orderId = event.resource?.supplementary_data?.related_ids?.order_id ?? null

    const statusMap: Record<string, string> = {
      'PAYMENT.CAPTURE.COMPLETED': 'COMPLETED',
      'PAYMENT.CAPTURE.DENIED': 'DENIED',
      'PAYMENT.CAPTURE.DECLINED': 'DECLINED',
      'PAYMENT.CAPTURE.REFUNDED': 'REFUNDED',
      'PAYMENT.CAPTURE.PENDING': 'PENDING',
    }

    const nextStatus = statusMap[eventType]
    if (!nextStatus) {
      return jsonResponse({ received: true, ignored: true, eventType })
    }

    const supabase = getSupabaseAdmin()
    if (supabase) {
      if (orderId) {
        await supabase
          .from('orders')
          .update({ status: nextStatus, paypal_capture_id: captureId })
          .eq('paypal_order_id', orderId)
      } else if (captureId) {
        await supabase
          .from('orders')
          .update({ status: nextStatus })
          .eq('paypal_capture_id', captureId)
      }
    }

    return jsonResponse({ received: true, eventType, status: nextStatus, orderId, captureId })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected webhook error'
    return jsonResponse({ error: message }, 500)
  }
})
