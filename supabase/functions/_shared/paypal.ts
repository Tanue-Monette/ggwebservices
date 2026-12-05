export const corsHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

export type ServerPlan = {
  id: string
  name: string
  amount: string
  currency: 'CAD'
}

/**
 * Authoritative server-side catalog. Never trust prices sent from the browser.
 */
export const SERVER_PLANS: Record<string, ServerPlan> = {
  'plan-1': { id: 'plan-1', name: 'BASIC - CONTRÔLE FICHE', amount: '196.00', currency: 'CAD' },
  'plan-2': {
    id: 'plan-2',
    name: 'SPÉCIAL - SUPPRESSION DES INFORMATIONS PRIVÉES',
    amount: '225.00',
    currency: 'CAD',
  },
  'plan-3': { id: 'plan-3', name: 'STANDARD - SÉCURITÉ AVANCÉE', amount: '265.00', currency: 'CAD' },
  'plan-4': { id: 'plan-4', name: 'AVANCÉ - OPTIMISATION PRO', amount: '299.00', currency: 'CAD' },
  'plan-5': {
    id: 'plan-5',
    name: 'PREMIUM - SEO LOCAL ET INTERNATIONAL',
    amount: '399.00',
    currency: 'CAD',
  },
  'plan-6': { id: 'plan-6', name: 'ELITE - SITE WEB', amount: '783.00', currency: 'CAD' },
}

export function getPayPalBaseUrl(): string {
  const mode = Deno.env.get('PAYPAL_MODE') ?? 'sandbox'
  return mode === 'live'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com'
}

export async function getPayPalAccessToken(): Promise<string> {
  const clientId = Deno.env.get('PAYPAL_CLIENT_ID')
  const clientSecret = Deno.env.get('PAYPAL_CLIENT_SECRET')

  if (!clientId || !clientSecret) {
    throw new Error('Missing PAYPAL_CLIENT_ID or PAYPAL_CLIENT_SECRET environment variable.')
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

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
    },
  })
}
