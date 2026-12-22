import {
  type BillingPayload,
  corsHeaders,
  getPayPalAccessToken,
  getPayPalBaseUrl,
  getSupabaseAdmin,
  isValidPaymentMethod,
  jsonResponse,
  type PaymentMethod,
  SERVER_PLANS,
} from '../_shared/paypal.ts'

type CaptureRequestBody = {
  orderId?: string
  planId?: string
  paymentMethod?: PaymentMethod
  billing?: BillingPayload
}

type PayPalOrderResponse = {
  id?: string
  status?: string
  message?: string
  details?: Array<{ issue?: string; description?: string }>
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

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405)
  }

  try {
    const { orderId, planId, paymentMethod: rawMethod, billing } =
      (await req.json()) as CaptureRequestBody

    if (!orderId) {
      return jsonResponse({ error: 'Missing orderId' }, 400)
    }

    const plan = planId ? SERVER_PLANS[planId] : undefined
    if (!plan) {
      return jsonResponse({ error: 'Invalid or unknown planId' }, 400)
    }

    const paymentMethod: PaymentMethod = isValidPaymentMethod(rawMethod) ? rawMethod : 'paypal'
    const accessToken = await getPayPalAccessToken()
    const baseUrl = getPayPalBaseUrl()
    const encodedOrderId = encodeURIComponent(orderId)

    let captureResponse = await fetch(`${baseUrl}/v2/checkout/orders/${encodedOrderId}/capture`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    })

    let captureData = (await captureResponse.json()) as PayPalOrderResponse

    // Idempotency: if already captured, fetch current order details instead of failing
    const isAlreadyCaptured =
      captureData.details?.some((d) => d.issue === 'ORDER_ALREADY_CAPTURED') ?? false

    if (!captureResponse.ok && isAlreadyCaptured) {
      captureResponse = await fetch(`${baseUrl}/v2/checkout/orders/${encodedOrderId}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      })
      captureData = (await captureResponse.json()) as PayPalOrderResponse
    }

    if (!captureResponse.ok) {
      return jsonResponse(
        {
          error:
            captureData.details?.[0]?.description ??
            captureData.message ??
            'PayPal order capture failed',
          details: captureData,
        },
        captureResponse.status || 400,
      )
    }

    const capture = captureData.purchase_units?.[0]?.payments?.captures?.[0]
    const captureId = capture?.id ?? null
    const captureStatus = capture?.status ?? captureData.status ?? 'PENDING'
    const amount = capture?.amount?.value ?? plan.amount
    const currency = capture?.amount?.currency_code ?? plan.currency

    const supabase = getSupabaseAdmin()
    if (supabase) {
      await supabase.from('orders').upsert(
        {
          paypal_order_id: orderId,
          paypal_capture_id: captureId,
          plan_id: plan.id,
          plan_name: plan.name,
          amount,
          currency,
          billing_period: plan.billingPeriod,
          payment_method: paymentMethod,
          status: captureStatus,
          customer_name: billing?.fullName ?? null,
          company_name: billing?.companyName ?? null,
          siret: billing?.siret ?? null,
          customer_email: billing?.email ?? captureData.payer?.email_address ?? null,
          customer_phone: billing?.phone ?? null,
        },
        { onConflict: 'paypal_order_id' },
      )
    }

    if (captureStatus !== 'COMPLETED') {
      return jsonResponse(
        {
          error: `Paiement en attente ou refusé (statut : ${captureStatus}).`,
          status: captureStatus,
          orderId,
          captureId,
        },
        402,
      )
    }

    return jsonResponse({
      status: captureStatus,
      orderId,
      captureId,
      amount,
      currency,
      paymentMethod,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error'
    return jsonResponse({ error: message }, 500)
  }
})
