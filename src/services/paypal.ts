export type PayPalBillingInfo = {
  fullName: string
  companyName: string
  siret?: string
  email: string
  phone: string
  address: string
}

export type CreatePayPalOrderResponse = {
  orderId: string
  planId: string
  amount: string
  currency: string
}

export type CapturePayPalOrderResponse = {
  status: string
  orderId: string
  captureId: string | null
  amount: string
  currency: string
}

function getEdgeFunctionConfig() {
  const supabaseUrl =
    typeof import.meta.env.VITE_SUPABASE_URL === 'string'
      ? import.meta.env.VITE_SUPABASE_URL.replace(/\/+$/, '')
      : ''
  const anonKey =
    typeof import.meta.env.VITE_SUPABASE_ANON_KEY === 'string'
      ? import.meta.env.VITE_SUPABASE_ANON_KEY
      : ''

  if (!supabaseUrl || !anonKey) {
    throw new Error(
      'Configuration Supabase manquante (VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY).',
    )
  }

  return { supabaseUrl, anonKey }
}

async function invokeEdgeFunction<T>(functionName: string, payload: unknown): Promise<T> {
  const { supabaseUrl, anonKey } = getEdgeFunctionConfig()
  const response = await fetch(`${supabaseUrl}/functions/v1/${functionName}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
    body: JSON.stringify(payload),
  })

  const data = (await response.json()) as T & { error?: string }
  if (!response.ok) {
    throw new Error(data.error ?? `Erreur Edge Function (${response.status})`)
  }
  return data
}

export function createPayPalOrder(planId: string): Promise<CreatePayPalOrderResponse> {
  return invokeEdgeFunction<CreatePayPalOrderResponse>('paypal-create-order', { planId })
}

export function capturePayPalOrder(
  orderId: string,
  planId: string,
  billing: PayPalBillingInfo,
): Promise<CapturePayPalOrderResponse> {
  return invokeEdgeFunction<CapturePayPalOrderResponse>('paypal-capture-order', {
    orderId,
    planId,
    billing,
  })
}
