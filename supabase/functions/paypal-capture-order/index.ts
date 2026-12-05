import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import {
  corsHeaders,
  getPayPalAccessToken,
  getPayPalBaseUrl,
  jsonResponse,
  SERVER_PLANS,
} from '../_shared/paypal.ts'

type CaptureRequestBody = {
  orderId?: string
  planId?: string
  billing?: {
    fullName?: string
    companyName?: string
    siret?: string
    email?: string
    phone?: string
    address?: string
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
    const { orderId, planId, billing } = (await req.json()) as CaptureRequestBody

    if (!orderId) {
      return jsonResponse({ error: 'Missing orderId' }, 400)
    }

    const plan = planId ? SERVER_PLANS[planId] : undefined
    if (!plan) {
      return jsonResponse({ error: 'Invalid or unknown planId' }, 400)
    }

    const accessToken = await getPayPalAccessToken()
    const captureResponse = await fetch(
      `${getPayPalBaseUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      },
    )

    const captureData = (await captureResponse.json()) as {
      id?: string
      status?: string
      message?: string
      payer?: { email_address?: string }
      purchase_units?: Array<{
        payments?: {
          captures?: Array<{
            id?: string
            status?: string
            amount?: { value?: string; currency_code?: string }
          }>
        }
      }>
    }

    if (!captureResponse.ok || captureData.status !== 'COMPLETED') {
      return jsonResponse(
        { error: captureData.message ?? 'PayPal order capture failed', details: captureData },
        captureResponse.status || 400,
      )
    }

    const capture = captureData.purchase_units?.[0]?.payments?.captures?.[0]
    const captureId = capture?.id ?? null

    // Persist order in Supabase if service role credentials are configured
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (supabaseUrl && serviceRoleKey) {
      const supabase = createClient(supabaseUrl, serviceRoleKey)
      await supabase.from('orders').insert({
        paypal_order_id: orderId,
        paypal_capture_id: captureId,
        plan_id: plan.id,
        plan_name: plan.name,
        amount: capture?.amount?.value ?? plan.amount,
        currency: capture?.amount?.currency_code ?? plan.currency,
        status: captureData.status,
        customer_name: billing?.fullName ?? null,
        company_name: billing?.companyName ?? null,
        siret: billing?.siret ?? null,
        customer_email: billing?.email ?? captureData.payer?.email_address ?? null,
        customer_phone: billing?.phone ?? null,
        customer_address: billing?.address ?? null,
      })
    }

    return jsonResponse({
      status: captureData.status,
      orderId,
      captureId,
      amount: capture?.amount?.value ?? plan.amount,
      currency: capture?.amount?.currency_code ?? plan.currency,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error'
    return jsonResponse({ error: message }, 500)
  }
})
