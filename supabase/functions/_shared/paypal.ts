import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

export const corsHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

export type PaymentMethod = 'card' | 'paypal' | 'google_pay' | 'apple_pay'

const ALLOWED_PAYMENT_METHODS: ReadonlySet<PaymentMethod> = new Set([
  'card',
  'paypal',
  'google_pay',
  'apple_pay',
])

export function isValidPaymentMethod(value: unknown): value is PaymentMethod {
  return typeof value === 'string' && ALLOWED_PAYMENT_METHODS.has(value as PaymentMethod)
}

export type BillingPayload = {
  fullName?: string
  companyName?: string
  siret?: string
  email?: string
  phone?: string
}

export type ServerPlan = {
  id: string
  name: string
  amount: string
  currency: 'CAD'
  billingPeriod: 'one_time'
}

/**
 * Authoritative server-side catalog. Never trust prices sent from the browser.
 * Note: plan-4 and plan-5 launch as one-time CAD orders for v1.
 */
export const SERVER_PLANS: Record<string, ServerPlan> = {
  'plan-1': {
    id: 'plan-1',
    name: 'BASIC - CONTRÔLE FICHE',
    amount: '196.00',
    currency: 'CAD',
    billingPeriod: 'one_time',
  },
  'plan-2': {
    id: 'plan-2',
    name: 'SPÉCIAL - SUPPRESSION DES INFORMATIONS PRIVÉES',
    amount: '225.00',
    currency: 'CAD',
    billingPeriod: 'one_time',
  },
  'plan-3': {
    id: 'plan-3',
    name: 'STANDARD - SÉCURITÉ AVANCÉE',
    amount: '265.00',
    currency: 'CAD',
    billingPeriod: 'one_time',
  },
  'plan-4': {
    id: 'plan-4',
    name: 'AVANCÉ - OPTIMISATION PRO',
    amount: '299.00',
    currency: 'CAD',
    billingPeriod: 'one_time',
  },
  'plan-5': {
    id: 'plan-5',
    name: 'PREMIUM - SEO LOCAL ET INTERNATIONAL',
    amount: '399.00',
    currency: 'CAD',
    billingPeriod: 'one_time',
  },
  'plan-6': {
    id: 'plan-6',
    name: 'ELITE - SITE WEB',
    amount: '783.00',
    currency: 'CAD',
    billingPeriod: 'one_time',
  },
}

export function isPayPalSandbox(): boolean {
  const sandboxEnv = Deno.env.get('PAYPAL_SANDBOX')?.trim().toLowerCase()
  if (sandboxEnv === 'false' || sandboxEnv === '0' || sandboxEnv === 'no') {
    return false
  }
  if (sandboxEnv === 'true' || sandboxEnv === '1' || sandboxEnv === 'yes') {
    return true
  }
  // Backward-compatible fallback for older PAYPAL_MODE env var
  const modeEnv = Deno.env.get('PAYPAL_MODE')?.trim().toLowerCase()
  return modeEnv !== 'live'
}

export function getPayPalRegion(): string {
  return Deno.env.get('PAYPAL_REGION')?.trim().toUpperCase() || 'CA'
}

export function getPayPalBaseUrl(): string {
  return isPayPalSandbox()
    ? 'https://api-m.sandbox.paypal.com'
    : 'https://api-m.paypal.com'
}

export async function getPayPalAccessToken(): Promise<string> {
  const clientId = Deno.env.get('PAYPAL_CLIENT_ID')?.trim()
  const clientSecret =
    Deno.env.get('PAYPAL_SECRET')?.trim() ||
    Deno.env.get('PAYPAL_CLIENT_SECRET')?.trim()

  if (!clientId || !clientSecret) {
    throw new Error('Missing PAYPAL_CLIENT_ID or PAYPAL_SECRET environment variable.')
  }

  const credentials = btoa(`${clientId}:${clientSecret}`)
  const response = await fetch(`${getPayPalBaseUrl()}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  })

  if (!response.ok) {
    const details = await response.text()
    throw new Error(`PayPal OAuth failed (${response.status}): ${details}`)
  }

  const data = (await response.json()) as { access_token?: string }
  if (!data.access_token) {
    throw new Error('PayPal OAuth response did not include access_token.')
  }

  return data.access_token
}

export async function getPayPalClientToken(): Promise<string> {
  const accessToken = await getPayPalAccessToken()
  const response = await fetch(`${getPayPalBaseUrl()}/v1/identity/generate-token`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Accept-Language': 'fr_CA',
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    const details = await response.text()
    throw new Error(`PayPal client token failed (${response.status}): ${details}`)
  }

  const data = (await response.json()) as { client_token?: string }
  if (!data.client_token) {
    throw new Error('PayPal response did not include client_token.')
  }

  return data.client_token
}

export function getSupabaseAdmin() {
  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!supabaseUrl || !serviceRoleKey) {
    return null
  }
  return createClient(supabaseUrl, serviceRoleKey)
}

export async function verifyPayPalWebhookSignature(
  headers: Headers,
  rawBody: string,
): Promise<{ configured: boolean; valid: boolean }> {
  const webhookId = Deno.env.get('PAYPAL_WEBHOOK_ID')?.trim()
  if (!webhookId) {
    return { configured: false, valid: false }
  }

  const authAlgo = headers.get('paypal-auth-algo')
  const certUrl = headers.get('paypal-cert-url')
  const transmissionId = headers.get('paypal-transmission-id')
  const transmissionSig = headers.get('paypal-transmission-sig')
  const transmissionTime = headers.get('paypal-transmission-time')

  if (!authAlgo || !certUrl || !transmissionId || !transmissionSig || !transmissionTime) {
    return { configured: true, valid: false }
  }

  const accessToken = await getPayPalAccessToken()
  const webhookEvent = JSON.parse(rawBody) as Record<string, unknown>

  const response = await fetch(`${getPayPalBaseUrl()}/v1/notifications/verify-webhook-signature`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      auth_algo: authAlgo,
      cert_url: certUrl,
      transmission_id: transmissionId,
      transmission_sig: transmissionSig,
      transmission_time: transmissionTime,
      webhook_id: webhookId,
      webhook_event: webhookEvent,
    }),
  })

  if (!response.ok) {
    return { configured: true, valid: false }
  }

  const result = (await response.json()) as { verification_status?: string }
  return { configured: true, valid: result.verification_status === 'SUCCESS' }
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
    },
  })
}
