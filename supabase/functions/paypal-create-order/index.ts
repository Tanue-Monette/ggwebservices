import {
  type BillingPayload,
  corsHeaders,
  getPayPalAccessToken,
  getPayPalBaseUrl,
  getSupabaseAdmin,
  isPayPalSandbox,
  isValidPaymentMethod,
  jsonResponse,
  type PaymentMethod,
  SERVER_PLANS,
} from '../_shared/paypal.ts'

type CreateOrderRequestBody = {
  planId?: string
  paymentMethod?: PaymentMethod
  billing?: BillingPayload
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405)
  }

  try {
    const { planId, paymentMethod: rawMethod, billing } =
      (await req.json()) as CreateOrderRequestBody

    const plan = planId ? SERVER_PLANS[planId] : undefined
    if (!plan) {
      return jsonResponse({ error: 'Invalid or unknown planId' }, 400)
    }

    const paymentMethod: PaymentMethod = isValidPaymentMethod(rawMethod) ? rawMethod : 'paypal'
    const accessToken = await getPayPalAccessToken()

    const bodyPayload: Record<string, unknown> = {
      intent: 'CAPTURE',
      purchase_units: [
        {
          reference_id: plan.id,
          custom_id: `${plan.id}:${paymentMethod}`,
          description: plan.name,
          amount: {
            currency_code: plan.currency,
            value: plan.amount,
          },
        },
      ],
      application_context: {
        brand_name: 'ggwebservice',
        locale: 'fr-CA',
        shipping_preference: 'NO_SHIPPING',
        user_action: 'PAY_NOW',
      },
    }

    // Request 3DS (SCA) when needed for card payments
    if (paymentMethod === 'card') {
      bodyPayload.payment_source = {
        card: {
          attributes: {
            verification: {
              method: 'SCA_WHEN_REQUIRED',
            },
          },
        },
      }
    }

    const orderResponse = await fetch(`${getPayPalBaseUrl()}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify(bodyPayload),
    })

    const orderData = (await orderResponse.json()) as { id?: string; message?: string }
    if (!orderResponse.ok || !orderData.id) {
      return jsonResponse(
        { error: orderData.message ?? 'Failed to create PayPal order' },
        orderResponse.status || 502,
      )
    }

    // Save PENDING order before customer completes payment
    const supabase = getSupabaseAdmin()
    if (supabase) {
      await supabase.from('orders').upsert(
        {
          paypal_order_id: orderData.id,
          plan_id: plan.id,
          plan_name: plan.name,
          amount: plan.amount,
          currency: plan.currency,
          billing_period: plan.billingPeriod,
          payment_method: paymentMethod,
          status: 'PENDING',
          customer_name: billing?.fullName ?? null,
          company_name: billing?.companyName ?? null,
          siret: billing?.siret ?? null,
          customer_email: billing?.email ?? null,
          customer_phone: billing?.phone ?? null,
        },
        { onConflict: 'paypal_order_id' },
      )
    }

    return jsonResponse({
      orderId: orderData.id,
      planId: plan.id,
      amount: plan.amount,
      currency: plan.currency,
      paymentMethod,
      sandbox: isPayPalSandbox(),
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error'
    return jsonResponse({ error: message }, 500)
  }
})
