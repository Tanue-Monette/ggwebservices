export type PayPalPaymentMethod = 'card' | 'paypal' | 'google_pay' | 'apple_pay'

export type PayPalBillingInfo = {
  fullName: string
  companyName: string
  siret?: string
  email: string
  phone: string
}

export type CreatePayPalOrderResponse = {
  orderId: string
  planId: string
  amount: string
  currency: string
  paymentMethod: PayPalPaymentMethod
  sandbox: boolean
}

export type CapturePayPalOrderResponse = {
  status: string
  orderId: string
  captureId: string | null
  amount: string
  currency: string
  paymentMethod: PayPalPaymentMethod
}

export type PayPalClientConfig = {
  clientId: string
  sandbox: boolean
  region: string
  isConfigured: boolean
}

export function getPayPalClientConfig(): PayPalClientConfig {
  const clientId =
    typeof import.meta.env.VITE_PAYPAL_CLIENT_ID === 'string'
      ? import.meta.env.VITE_PAYPAL_CLIENT_ID.trim()
      : ''
  const sandboxRaw =
    typeof import.meta.env.VITE_PAYPAL_SANDBOX === 'string'
      ? import.meta.env.VITE_PAYPAL_SANDBOX.trim().toLowerCase()
      : 'true'
  const region =
    typeof import.meta.env.VITE_PAYPAL_REGION === 'string' &&
    import.meta.env.VITE_PAYPAL_REGION.trim() !== ''
      ? import.meta.env.VITE_PAYPAL_REGION.trim().toUpperCase()
      : 'CA'

  return {
    clientId,
    sandbox: sandboxRaw !== 'false' && sandboxRaw !== '0' && sandboxRaw !== 'no',
    region,
    isConfigured: clientId !== '' && !clientId.startsWith('your-paypal'),
  }
}

function getEdgeFunctionConfig() {
  const supabaseUrl =
    typeof import.meta.env.VITE_SUPABASE_URL === 'string'
      ? import.meta.env.VITE_SUPABASE_URL.trim().replace(/\/+$/, '')
      : ''
  const anonKey =
    typeof import.meta.env.VITE_SUPABASE_ANON_KEY === 'string'
      ? import.meta.env.VITE_SUPABASE_ANON_KEY.trim()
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

export function createPayPalOrder(
  planId: string,
  paymentMethod: PayPalPaymentMethod,
  billing?: PayPalBillingInfo,
): Promise<CreatePayPalOrderResponse> {
  return invokeEdgeFunction<CreatePayPalOrderResponse>('paypal-create-order', {
    planId,
    paymentMethod,
    billing,
  })
}

export function capturePayPalOrder(
  orderId: string,
  planId: string,
  paymentMethod: PayPalPaymentMethod,
  billing: PayPalBillingInfo,
): Promise<CapturePayPalOrderResponse> {
  return invokeEdgeFunction<CapturePayPalOrderResponse>('paypal-capture-order', {
    orderId,
    planId,
    paymentMethod,
    billing,
  })
}

export function getPayPalClientToken(): Promise<{ clientToken: string }> {
  return invokeEdgeFunction<{ clientToken: string }>('paypal-client-token', {})
}

// Lightweight global typing for the dynamically loaded PayPal JS SDK
export type GooglePaySdkConfig = {
  isEligible: boolean
  apiVersion: number
  apiVersionMinor: number
  allowedPaymentMethods: unknown[]
  merchantInfo: Record<string, unknown>
}

export type ApplePaySdkConfig = {
  isEligible: boolean
  countryCode: string
  currencyCode: string
  merchantCapabilities: string[]
  supportedNetworks: string[]
}

export type PayPalSdkInstance = {
  FUNDING: {
    PAYPAL: string
  }
  Buttons: (config: {
    fundingSource?: string
    style?: Record<string, unknown>
    createOrder: () => Promise<string>
    onApprove: (data: { orderID: string }) => Promise<void>
    onCancel?: () => void
    onError?: (err: unknown) => void
  }) => {
    isEligible: () => boolean
    render: (selector: string) => Promise<void>
    close?: () => Promise<void>
  }
  CardFields: (config: {
    createOrder: () => Promise<string>
    onApprove: (data: { orderID: string }) => Promise<void>
    onError?: (err: unknown) => void
    style?: Record<string, unknown>
  }) => {
    isEligible: () => boolean
    NameField: (opts?: Record<string, unknown>) => { render: (selector: string) => Promise<void> }
    NumberField: (opts?: Record<string, unknown>) => { render: (selector: string) => Promise<void> }
    ExpiryField: (opts?: Record<string, unknown>) => { render: (selector: string) => Promise<void> }
    CVVField: (opts?: Record<string, unknown>) => { render: (selector: string) => Promise<void> }
    submit: () => Promise<void>
  }
  Googlepay?: () => {
    config: () => Promise<{
      isEligible: boolean
      apiVersion: number
      apiVersionMinor: number
      allowedPaymentMethods: unknown[]
      merchantInfo: Record<string, unknown>
    }>
    confirmOrder: (input: { orderId: string; paymentMethodData: unknown }) => Promise<{
      status: string
    }>
  }
  Applepay?: () => {
    config: () => Promise<{
      isEligible: boolean
      countryCode: string
      currencyCode: string
      merchantCapabilities: string[]
      supportedNetworks: string[]
    }>
    validateMerchant: (input: { validationUrl: string }) => Promise<{ merchantSession: unknown }>
    confirmOrder: (input: {
      orderId: string
      token: unknown
      billingContact?: unknown
      shippingContact?: unknown
    }) => Promise<void>
  }
}

declare global {
  interface Window {
    paypal?: PayPalSdkInstance
    google?: {
      payments?: {
        api?: {
          PaymentsClient: new (options: { environment: 'TEST' | 'PRODUCTION' }) => {
            isReadyToPay: (req: unknown) => Promise<{ result: boolean }>
            loadPaymentData: (req: unknown) => Promise<{ paymentMethodData: unknown }>
            createButton: (options: {
              onClick: () => void
              buttonColor?: 'default' | 'black' | 'white'
              buttonType?: 'buy' | 'donate' | 'plain' | 'pay' | 'checkout'
              buttonSizeMode?: 'static' | 'fill'
              buttonLocale?: string
              allowedPaymentMethods?: unknown[]
            }) => HTMLElement
          }
        }
      }
    }
    ApplePaySession?: {
      canMakePayments: () => boolean
      STATUS_SUCCESS: number
      STATUS_FAILURE: number
      new (
        version: number,
        request: Record<string, unknown>,
      ): {
        onvalidatemerchant: ((event: { validationURL: string }) => void) | null
        onpaymentauthorized: ((event: { payment: { token: unknown } }) => void) | null
        oncancel: (() => void) | null
        completeMerchantValidation: (session: unknown) => void
        completePayment: (status: number) => void
        begin: () => void
      }
    }
  }
}

let sdkLoadPromise: Promise<PayPalSdkInstance> | null = null

export function loadPayPalSdk(): Promise<PayPalSdkInstance> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('PayPal SDK cannot load outside the browser.'))
  }
  if (window.paypal) {
    return Promise.resolve(window.paypal)
  }
  if (sdkLoadPromise) {
    return sdkLoadPromise
  }

  const config = getPayPalClientConfig()
  if (!config.isConfigured) {
    return Promise.reject(
      new Error('VITE_PAYPAL_CLIENT_ID manquant dans votre fichier .env.'),
    )
  }

  const params = new URLSearchParams({
    'client-id': config.clientId,
    currency: 'CAD',
    intent: 'capture',
    components: 'buttons,card-fields,googlepay,applepay',
    locale: 'fr_CA',
  })

  if (config.sandbox) {
    params.set('buyer-country', config.region)
  }

  sdkLoadPromise = new Promise<PayPalSdkInstance>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-paypal-sdk="true"]')
    if (existing) {
      existing.addEventListener('load', () => {
        if (window.paypal) resolve(window.paypal)
        else reject(new Error('PayPal SDK loaded without window.paypal.'))
      })
      existing.addEventListener('error', () => {
        sdkLoadPromise = null
        reject(new Error('Impossible de charger le SDK PayPal.'))
      })
      return
    }

    const script = document.createElement('script')
    script.src = `https://www.paypal.com/sdk/js?${params.toString()}`
    script.async = true
    script.setAttribute('data-paypal-sdk', 'true')
    script.onload = () => {
      if (window.paypal) {
        resolve(window.paypal)
      } else {
        sdkLoadPromise = null
        reject(new Error('PayPal SDK loaded without window.paypal.'))
      }
    }
    script.onerror = () => {
      sdkLoadPromise = null
      reject(new Error('Impossible de charger le SDK PayPal.'))
    }
    document.head.appendChild(script)
  })

  return sdkLoadPromise
}

export function loadGooglePayScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Google Pay cannot load outside the browser.'))
  }
  if (window.google?.payments?.api) {
    return Promise.resolve()
  }
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-google-pay-sdk="true"]')
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('Impossible de charger Google Pay.')))
      return
    }
    const script = document.createElement('script')
    script.src = 'https://pay.google.com/gp/p/js/pay.js'
    script.async = true
    script.setAttribute('data-google-pay-sdk', 'true')
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Impossible de charger Google Pay.'))
    document.head.appendChild(script)
  })
}
