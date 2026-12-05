import {
  corsHeaders,
  getPayPalAccessToken,
  getPayPalBaseUrl,
  jsonResponse,
  SERVER_PLANS,
} from '../_shared/paypal.ts'

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405)
  }

  try {
    const { planId } = (await req.json()) as { planId?: string }
    const plan = planId ? SERVER_PLANS[planId] : undefined

    if (!plan) {
      return jsonResponse({ error: 'Invalid or unknown planId' }, 400)
    }

    const accessToken = await getPayPalAccessToken()
    const orderResponse = await fetch(`${getPayPalBaseUrl()}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [
          {
            reference_id: plan.id,
            description: plan.name,
            amount: {
              currency_code: plan.currency,
              value: plan.amount,
            },
          },
        ],
      }),
    })

    const orderData = (await orderResponse.json()) as { id?: string; message?: string }
    if (!orderResponse.ok || !orderData.id) {
      return jsonResponse(
        { error: orderData.message ?? 'Failed to create PayPal order' },
        orderResponse.status || 502,
      )
    }

    return jsonResponse({
      orderId: orderData.id,
      planId: plan.id,
      amount: plan.amount,
      currency: plan.currency,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error'
    return jsonResponse({ error: message }, 500)
  }
})
