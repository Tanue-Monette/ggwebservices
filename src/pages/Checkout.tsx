import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { plans, type Plan } from '@/config/pricing'
import { site } from '@/config/site'
import { PayPalButtonContainer } from '@/design-system/components/PayPalButtonContainer'
import { Reveal } from '@/design-system/components/Reveal'
import {
  capturePayPalOrder,
  createPayPalOrder,
  getPayPalClientConfig,
  loadGooglePayScript,
  loadPayPalSdk,
  type ApplePaySdkConfig,
  type GooglePaySdkConfig,
  type PayPalBillingInfo,
  type PayPalSdkInstance,
} from '@/services/paypal'

type PaymentMethod = 'card' | 'paypal' | 'google_pay' | 'apple_pay'

type BillingFormState = {
  fullName: string
  companyName: string
  siret: string
  email: string
  phone: string
  cardNumber: string
  cardExpiry: string
  cardCvc: string
  cardHolder: string
  termsAgree: boolean
}

type FormErrors = Partial<Record<keyof BillingFormState, string>>

const FALLBACK_PLAN = {
  name: 'Pack Croissance Locale',
  priceHt: 149,
  currency: '€',
  period: '/ mois HT',
  features: [
    "Optimisation complète de votre fiche d'établissement",
    'Référencement local avancé (positionnement Local 3-Pack)',
    'Stratégie de mots-clés géolocalisés de proximité',
    'Gestion proactive et réponse soignée aux avis clients',
    'Envoi de votre kit QR Code avis clients prêt-à-imprimer',
    'Accompagnement dédié et hotline prioritaire en France',
  ],
} as const

function isPlaceholder(value: string | undefined): boolean {
  if (!value) return true
  const trimmed = value.trim()
  return trimmed.length === 0 || (trimmed.startsWith('[') && trimmed.endsWith(']'))
}

function formatEur(amount: number, currency = '€'): string {
  return `${amount.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${currency}`
}

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4)
  if (digits.length <= 2) return digits
  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

function isValidLuhn(digits: string): boolean {
  let sum = 0
  let shouldDouble = false
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number.parseInt(digits[i] ?? '0', 10)
    if (shouldDouble) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
    shouldDouble = !shouldDouble
  }
  return sum % 10 === 0
}

function resolveCheckoutPlan(matchedPlan: Plan | undefined) {
  if (!matchedPlan || isPlaceholder(matchedPlan.name) || isPlaceholder(matchedPlan.price)) {
    const tva = FALLBACK_PLAN.priceHt * 0.2
    const ttc = FALLBACK_PLAN.priceHt + tva
    return {
      planId: 'plan-4',
      numericAmount: FALLBACK_PLAN.priceHt.toFixed(2),
      currencyCode: 'CAD',
      name: FALLBACK_PLAN.name,
      headlinePrice: `${FALLBACK_PLAN.priceHt} ${FALLBACK_PLAN.currency}`,
      period: FALLBACK_PLAN.period,
      subtotalLabel: formatEur(FALLBACK_PLAN.priceHt, FALLBACK_PLAN.currency),
      tvaLabel: formatEur(tva, FALLBACK_PLAN.currency),
      totalLabel: formatEur(ttc, FALLBACK_PLAN.currency),
      features: [...FALLBACK_PLAN.features],
    }
  }

  const numericPrice = Number.parseFloat(
    matchedPlan.price.replace(/[^0-9.,]/g, '').replace(',', '.'),
  )
  const currency = isPlaceholder(matchedPlan.currency) ? '€' : matchedPlan.currency
  const period = isPlaceholder(matchedPlan.period) ? '/ mois HT' : matchedPlan.period
  const hasNumericPrice = Number.isFinite(numericPrice) && numericPrice > 0
  const tva = hasNumericPrice ? numericPrice * 0.2 : 0
  const ttc = hasNumericPrice ? numericPrice + tva : 0

  return {
    planId: matchedPlan.id,
    numericAmount: hasNumericPrice ? numericPrice.toFixed(2) : '0.00',
    currencyCode: matchedPlan.currency === 'CAD' ? 'CAD' : 'CAD',
    name: matchedPlan.name,
    headlinePrice: hasNumericPrice ? `${numericPrice} ${currency}` : matchedPlan.price,
    period,
    subtotalLabel: hasNumericPrice ? formatEur(numericPrice, currency) : matchedPlan.price,
    tvaLabel: hasNumericPrice ? formatEur(tva, currency) : '—',
    totalLabel: hasNumericPrice ? formatEur(ttc, currency) : matchedPlan.price,
    features:
      matchedPlan.features.length > 0 ? matchedPlan.features : [...FALLBACK_PLAN.features],
  }
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`size-5 shrink-0 text-ink-900 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CardBrandLogos() {
  return (
    <span className="flex items-center gap-2" aria-hidden="true">
      {/* Visa */}
      <svg className="h-5 w-auto" viewBox="0 0 48 16" fill="none">
        <path
          d="M19.4 1.2L16.2 14.8H13.1L16.3 1.2H19.4ZM32.3 10.1L34 5.4L35 10.1H32.3ZM35.8 14.8H38.7L36.2 1.2H33.5C32.9 1.2 32.4 1.5 32.1 2.1L27.1 14.8H30.4L31.1 12.9H35.2L35.8 14.8ZM27.9 10.3C27.9 6.7 23 6.5 23 4.9C23 4.4 23.5 3.9 24.5 3.7C25 3.6 26.4 3.6 27.9 4.3L28.5 1.6C27.6 1.3 26.5 1 25.1 1C21.9 1 19.7 2.7 19.7 5.2C19.7 7 21.3 8 22.5 8.6C23.8 9.2 24.2 9.6 24.2 10.2C24.2 11 23.2 11.4 22.3 11.4C20.7 11.4 19.8 11 19 10.6L18.4 13.4C19.3 13.8 20.8 14.2 22.4 14.2C25.8 14.2 27.9 12.5 27.9 10.3ZM13.8 1.2L8.9 14.8H5.6L3.2 3.9C3.1 3.3 2.9 3.1 2.4 2.8C1.7 2.4 0.5 2 0 1.9L0.1 1.2H5.4C6.1 1.2 6.7 1.7 6.8 2.5L8 9.1L11.2 1.2H13.8Z"
          fill="#1A4597"
        />
      </svg>
      {/* Discover Network */}
      <span className="flex flex-col items-end leading-none">
        <span className="flex items-center text-[8px] font-black tracking-tight text-ink-900">
          DISC
          <span className="mx-px inline-block size-2 rounded-full bg-[#F47216]" />
          VER
        </span>
        <span className="text-[6px] font-semibold tracking-wider text-ink-600">NETWORK</span>
      </span>
      {/* American Express */}
      <span className="flex flex-col items-center leading-[0.85] text-[7px] font-black tracking-tight text-[#016FD0]">
        <span>AMERICAN</span>
        <span>EXPRESS</span>
      </span>
      {/* Mastercard */}
      <svg className="h-5 w-auto" viewBox="0 0 32 20" fill="none">
        <circle cx="12" cy="10" r="8" fill="#EB001B" />
        <circle cx="20" cy="10" r="8" fill="#F79E1B" fillOpacity="0.92" />
      </svg>
    </span>
  )
}

function PayPalBrandLogo() {
  return (
    <span className="flex items-center gap-1.5" aria-hidden="true">
      <svg className="h-5 w-auto" viewBox="0 0 24 28" fill="none">
        <path
          d="M19.8 5.2C19.5 3.1 17.8 1.5 15 1.5H7.2C6.6 1.5 6.1 1.9 6 2.5L2.7 23.3C2.6 23.8 3 24.2 3.4 24.2H8.2L9.4 16.6L9.4 16.9C9.5 16.3 10 15.9 10.6 15.9H13.1C18 15.9 21.8 13.9 22.9 8.2C22.9 8 23 7.8 23 7.6C22.2 6.5 21.1 5.6 19.8 5.2Z"
          fill="#003087"
        />
        <path
          d="M10.6 15.9C10 15.9 9.5 16.3 9.4 16.9L8.2 24.2L7.7 26.8C7.6 27.2 7.9 27.6 8.3 27.6H12.4C12.9 27.6 13.3 27.2 13.4 26.7L14.2 21.4C14.3 20.9 14.7 20.5 15.2 20.5H15.9C20.1 20.5 23.4 18.8 24.3 13.9C24.7 11.8 24.5 10.1 23.4 8.9C23.1 8.5 22.7 8.2 22.2 8C21.3 13.9 17.6 15.9 12.6 15.9H10.6Z"
          fill="#009CDE"
        />
      </svg>
      <span className="text-lg font-extrabold italic tracking-tight text-[#003087]">
        Pay<span className="text-[#009CDE]">Pal</span>
      </span>
    </span>
  )
}

function GooglePayBadge() {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full border border-ink-900/75 bg-white px-2.5 py-0.5"
      aria-hidden="true"
    >
      <svg className="size-4" viewBox="0 0 24 24">
        <path
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          fill="#4285F4"
        />
        <path
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          fill="#34A853"
        />
        <path
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          fill="#FBBC05"
        />
        <path
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          fill="#EA4335"
        />
      </svg>
      <span className="text-sm font-medium text-ink-600">Pay</span>
    </span>
  )
}

function ApplePayBadge() {
  return (
    <span className="inline-flex items-center gap-0.5 text-ink-900" aria-hidden="true">
      <svg className="h-5 w-auto -mt-0.5" viewBox="0 0 20 24" fill="currentColor">
        <path d="M16.12 12.66c-.02-2.28 1.86-3.38 1.94-3.43-1.06-1.55-2.71-1.76-3.3-1.78-1.4-.14-2.74.83-3.45.83-.72 0-1.82-.81-2.99-.79-1.54.02-2.96.9-3.75 2.28-1.6 2.78-.41 6.9 1.15 9.15.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.78.74 2.99.72 1.24-.02 2.02-1.12 2.77-2.22.87-1.28 1.23-2.51 1.25-2.58-.03-.01-2.42-.93-2.44-3.74zM13.86 5.95c.63-.77 1.06-1.83.94-2.9-.91.04-2.02.61-2.67 1.37-.58.67-1.09 1.75-.96 2.79 1.02.08 2.06-.52 2.69-1.26z" />
      </svg>
      <span className="text-lg font-medium tracking-tight">Pay</span>
    </span>
  )
}

function PaymentPanelFooter() {
  return (
    <div className="flex flex-col gap-2 pt-1">
      <div className="flex items-center gap-2 text-xs font-medium text-ink-600">
        <svg
          aria-hidden="true"
          className="size-4 shrink-0 text-plum-700"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <rect height="11" rx="2" width="18" x="3" y="11" />
          <path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Paiements chiffrés et sécurisés</span>
      </div>
      <p className="m-0 text-xs leading-relaxed text-ink-600">
        En validant votre commande, vous acceptez nos{' '}
        <Link
          className="font-semibold text-ink-900 underline hover:text-brand-700"
          to="/conditions-generales-de-vente"
        >
          Conditions Générales de Vente
        </Link>{' '}
        et confirmez avoir lu notre{' '}
        <Link
          className="font-semibold text-ink-900 underline hover:text-brand-700"
          to="/politique-de-confidentialite"
        >
          Politique de confidentialité
        </Link>
        .
      </p>
    </div>
  )
}

const inputBaseClass =
  'w-full rounded-full bg-white px-5 py-3 text-base text-ink-900 placeholder:text-ink-600/60 shadow-[inset_0_0_0_1.5px_var(--color-mist-200)] focus:shadow-[0_0_0_3px_var(--color-brand-200),inset_0_0_0_1.5px_var(--color-brand-700)] outline-none transition-all'

const inputErrorClass =
  'w-full rounded-full bg-white px-5 py-3 text-base text-ink-900 placeholder:text-ink-600/60 shadow-[inset_0_0_0_1.5px_var(--color-danger-700)] focus:shadow-[0_0_0_3px_rgb(185_28_28_/_0.2),inset_0_0_0_1.5px_var(--color-danger-700)] outline-none transition-all'

const cardFieldWrapperClass =
  'flex h-12 w-full items-center overflow-hidden rounded-full bg-white px-5 shadow-[inset_0_0_0_1.5px_var(--color-mist-200)] transition-all focus-within:shadow-[0_0_0_3px_var(--color-brand-200),inset_0_0_0_1.5px_var(--color-brand-700)]'

const paypalCardFieldStyles = {
  input: {
    'font-size': '16px',
    'font-family': "'Poppins', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
    'font-weight': '400',
    color: '#0f2a28',
    padding: '0',
    'background-color': 'transparent',
    border: 'none',
    outline: 'none',
  },
  '.invalid': {
    color: '#b91c1c',
  },
  ':focus': {
    color: '#0f2a28',
  },
  '::placeholder': {
    color: 'rgba(75, 95, 93, 0.6)',
  },
}

export function Checkout() {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const locationState = location.state as { planId?: string } | null
  const requestedPlanId = searchParams.get('plan') ?? locationState?.planId

  const summary = useMemo(() => {
    const matched =
      (requestedPlanId ? plans.find((p) => p.id === requestedPlanId) : undefined) ??
      plans.find((p) => p.recommended) ??
      plans[0]
    return resolveCheckoutPlan(matched)
  }, [requestedPlanId])

  const paypalConfig = useMemo(() => getPayPalClientConfig(), [])
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [isSuccessOpen, setIsSuccessOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentError, setPaymentError] = useState<string | null>(null)
  const [completedOrder, setCompletedOrder] = useState<{
    orderId: string
    captureId: string | null
  } | null>(null)
  const [paypalSdk, setPaypalSdk] = useState<PayPalSdkInstance | null>(null)
  const [cardFieldsReady, setCardFieldsReady] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [googlePayStatus, setGooglePayStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const [googlePayNote, setGooglePayNote] = useState<string | null>(null)
  const [applePayStatus, setApplePayStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const [applePayNote, setApplePayNote] = useState<string | null>(null)
  const cardFieldsRef = useRef<ReturnType<PayPalSdkInstance['CardFields']> | null>(null)
  const googlePayConfigRef = useRef<GooglePaySdkConfig | null>(null)
  const googlePayClientRef = useRef<InstanceType<
    NonNullable<NonNullable<NonNullable<Window['google']>['payments']>['api']>['PaymentsClient']
  > | null>(null)
  const googlePayBtnContainerRef = useRef<HTMLDivElement | null>(null)
  const applePayConfigRef = useRef<ApplePaySdkConfig | null>(null)
  const formRef = useRef<BillingFormState | null>(null)
  const [form, setForm] = useState<BillingFormState>({
    fullName: '',
    companyName: '',
    siret: '',
    email: '',
    phone: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardHolder: '',
    termsAgree: false,
  })

  useEffect(() => {
    document.title = `${site.name} – Paiement`
  }, [])

  useEffect(() => {
    formRef.current = form
  }, [form])

  useEffect(() => {
    if (!paypalConfig.isConfigured) return
    let active = true
    loadPayPalSdk()
      .then((sdk) => {
        if (active) setPaypalSdk(sdk)
      })
      .catch((err: unknown) => {
        if (active) {
          setPaymentError(
            err instanceof Error ? err.message : 'Impossible de charger PayPal.',
          )
        }
      })
    return () => {
      active = false
    }
  }, [paypalConfig.isConfigured])

  function getBillingPayload(): PayPalBillingInfo {
    const current = formRef.current ?? form
    return {
      fullName: current.fullName.trim(),
      companyName: current.companyName.trim(),
      siret: current.siret.trim() || undefined,
      email: current.email.trim(),
      phone: current.phone.trim(),
    }
  }

  function validateBillingOnly(): FormErrors {
    const current = formRef.current ?? form
    const nextErrors: FormErrors = {}
    if (!current.fullName.trim()) {
      nextErrors.fullName = 'Veuillez renseigner le nom et prénom du gérant.'
    }
    if (!current.companyName.trim()) {
      nextErrors.companyName = "Veuillez renseigner le nom de l'établissement."
    }
    if (current.siret.trim()) {
      const siretDigits = current.siret.replace(/\s+/g, '')
      if (!/^\d{14}$/.test(siretDigits)) {
        nextErrors.siret = 'Le numéro SIRET doit contenir exactement 14 chiffres.'
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse email valide.'
    }
    if (current.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone valide.'
    }
    if (!current.termsAgree) {
      nextErrors.termsAgree =
        'Vous devez accepter les Conditions Générales de Vente et la Politique de confidentialité.'
    }
    return nextErrors
  }

  // Mount official PayPal Buttons when PayPal option is active
  useEffect(() => {
    if (!paypalSdk || paymentMethod !== 'paypal') return
    const container = document.getElementById('paypal-button-container')
    if (!container) return
    container.innerHTML = ''

    const buttons = paypalSdk.Buttons({
      fundingSource: paypalSdk.FUNDING.PAYPAL,
      style: { layout: 'vertical', shape: 'pill', label: 'pay', height: 48 },
      createOrder: async () => {
        setPaymentError(null)
        const billingErrors = validateBillingOnly()
        if (Object.keys(billingErrors).length > 0) {
          setErrors(billingErrors)
          throw new Error('Veuillez compléter les informations de facturation et accepter les CGV.')
        }
        const order = await createPayPalOrder(summary.planId, 'paypal', getBillingPayload())
        return order.orderId
      },
      onApprove: async (data) => {
        setIsProcessing(true)
        setPaymentError(null)
        try {
          const captured = await capturePayPalOrder(
            data.orderID,
            summary.planId,
            'paypal',
            getBillingPayload(),
          )
          setCompletedOrder({ orderId: captured.orderId, captureId: captured.captureId })
          setIsSuccessOpen(true)
        } catch (err: unknown) {
          setPaymentError(err instanceof Error ? err.message : 'Erreur lors de la capture PayPal.')
        } finally {
          setIsProcessing(false)
        }
      },
      onCancel: () => {
        setPaymentError('Paiement PayPal annulé.')
      },
      onError: (err) => {
        setPaymentError(err instanceof Error ? err.message : 'Une erreur PayPal est survenue.')
      },
    })

    if (buttons.isEligible()) {
      void buttons.render('#paypal-button-container')
    }

    return () => {
      void buttons.close?.()
    }
  }, [paypalSdk, paymentMethod, summary.planId])

  // Mount PayPal hosted Card Fields when Card option is active & SDK is loaded
  useEffect(() => {
    if (!paypalSdk || paymentMethod !== 'card') {
      setCardFieldsReady(false)
      return
    }
    const numberEl = document.getElementById('paypal-card-number')
    if (!numberEl) return

    const cardFields = paypalSdk.CardFields({
      style: paypalCardFieldStyles,
      createOrder: async () => {
        setPaymentError(null)
        const order = await createPayPalOrder(summary.planId, 'card', getBillingPayload())
        return order.orderId
      },
      onApprove: async (data) => {
        setIsProcessing(true)
        setPaymentError(null)
        try {
          const captured = await capturePayPalOrder(
            data.orderID,
            summary.planId,
            'card',
            getBillingPayload(),
          )
          setCompletedOrder({ orderId: captured.orderId, captureId: captured.captureId })
          setIsSuccessOpen(true)
        } catch (err: unknown) {
          setPaymentError(err instanceof Error ? err.message : 'Paiement par carte refusé.')
        } finally {
          setIsProcessing(false)
        }
      },
      onError: (err) => {
        setIsProcessing(false)
        setPaymentError(err instanceof Error ? err.message : 'Erreur lors du paiement par carte.')
      },
    })

    if (!cardFields.isEligible()) {
      setCardFieldsReady(false)
      return
    }

    cardFieldsRef.current = cardFields
    Promise.all([
      cardFields.NameField({ placeholder: 'Ex. THOMAS RENAUD' }).render('#paypal-card-name'),
      cardFields.NumberField({ placeholder: '4532 •••• •••• 8890' }).render('#paypal-card-number'),
      cardFields.ExpiryField({ placeholder: 'MM/AA' }).render('#paypal-card-expiry'),
      cardFields.CVVField({ placeholder: '•••' }).render('#paypal-card-cvv'),
    ])
      .then(() => setCardFieldsReady(true))
      .catch(() => setCardFieldsReady(false))
  }, [paypalSdk, paymentMethod, summary.planId])

  // Preload Google Pay config & script so click triggers loadPaymentData directly
  useEffect(() => {
    if (!paypalConfig.isConfigured) {
      setGooglePayStatus('unavailable')
      setGooglePayNote('Ajoutez VITE_PAYPAL_CLIENT_ID pour activer Google Pay.')
      return
    }
    if (!paypalSdk) return
    if (!paypalSdk.Googlepay) {
      setGooglePayStatus('unavailable')
      setGooglePayNote("Google Pay n'est pas activé sur cette application PayPal.")
      return
    }

    let active = true
    ;(async () => {
      try {
        await loadGooglePayScript()
        const googlepay = paypalSdk.Googlepay!()
        const gpConfig = await googlepay.config()
        if (!active) return
        if (!gpConfig.isEligible || !window.google?.payments?.api) {
          setGooglePayStatus('unavailable')
          setGooglePayNote("Google Pay n'est pas disponible sur ce navigateur ou ce compte.")
          return
        }
        const paymentsClient = new window.google.payments.api.PaymentsClient({
          environment: paypalConfig.sandbox ? 'TEST' : 'PRODUCTION',
        })
        const ready = await paymentsClient.isReadyToPay({
          apiVersion: gpConfig.apiVersion,
          apiVersionMinor: gpConfig.apiVersionMinor,
          allowedPaymentMethods: gpConfig.allowedPaymentMethods,
        })
        if (!active) return
        if (!ready.result) {
          setGooglePayStatus('unavailable')
          setGooglePayNote("Aucun moyen de paiement Google Pay n'est configuré sur cet appareil.")
          return
        }
        googlePayConfigRef.current = gpConfig
        googlePayClientRef.current = paymentsClient
        setGooglePayNote(null)
        setGooglePayStatus('ready')
      } catch {
        if (active) {
          setGooglePayStatus('unavailable')
          setGooglePayNote("Impossible d'initialiser Google Pay sur ce navigateur.")
        }
      }
    })()

    return () => {
      active = false
    }
  }, [paypalSdk, paypalConfig.isConfigured, paypalConfig.sandbox])

  // Preload Apple Pay eligibility & config so click calls ApplePaySession.begin() synchronously
  useEffect(() => {
    if (typeof window === 'undefined' || !window.ApplePaySession?.canMakePayments?.()) {
      setApplePayStatus('unavailable')
      setApplePayNote(
        'Apple Pay est disponible uniquement sur Safari avec un appareil Apple compatible en HTTPS.',
      )
      return
    }
    if (!paypalConfig.isConfigured) {
      setApplePayStatus('unavailable')
      setApplePayNote('Ajoutez VITE_PAYPAL_CLIENT_ID pour activer Apple Pay.')
      return
    }
    if (!paypalSdk) return
    if (!paypalSdk.Applepay) {
      setApplePayStatus('unavailable')
      setApplePayNote("Apple Pay n'est pas activé sur cette application PayPal.")
      return
    }

    let active = true
    paypalSdk
      .Applepay()
      .config()
      .then((apConfig) => {
        if (!active) return
        if (!apConfig.isEligible) {
          setApplePayStatus('unavailable')
          setApplePayNote("Apple Pay n'est pas éligible pour ce compte marchand PayPal.")
          return
        }
        applePayConfigRef.current = apConfig
        setApplePayNote(null)
        setApplePayStatus('ready')
      })
      .catch(() => {
        if (active) {
          setApplePayStatus('unavailable')
          setApplePayNote("Impossible d'initialiser Apple Pay pour ce domaine.")
        }
      })

    return () => {
      active = false
    }
  }, [paypalSdk, paypalConfig.isConfigured])

  function handleCardButtonClick() {
    setPaymentError(null)
    if (paypalConfig.isConfigured && cardFieldsReady && cardFieldsRef.current) {
      const billingErrors = validateBillingOnly()
      if (Object.keys(billingErrors).length > 0) {
        setErrors(billingErrors)
        return
      }
      setIsProcessing(true)
      cardFieldsRef.current.submit().catch((err: unknown) => {
        setPaymentError(err instanceof Error ? err.message : 'Erreur lors du paiement par carte.')
        setIsProcessing(false)
      })
      return
    }

    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setIsSuccessOpen(true)
  }

  async function handleGooglePayClick() {
    setPaymentError(null)
    const billingErrors = validateBillingOnly()
    if (Object.keys(billingErrors).length > 0) {
      setErrors(billingErrors)
      return
    }

    const gpConfig = googlePayConfigRef.current
    const paymentsClient = googlePayClientRef.current
    if (!paypalSdk?.Googlepay || !gpConfig || !paymentsClient) {
      setPaymentError(
        googlePayNote ?? "Google Pay n'est pas encore disponible pour cette configuration.",
      )
      return
    }

    setIsProcessing(true)
    try {
      const googlepay = paypalSdk.Googlepay()
      const paymentData = await paymentsClient.loadPaymentData({
        apiVersion: gpConfig.apiVersion,
        apiVersionMinor: gpConfig.apiVersionMinor,
        allowedPaymentMethods: gpConfig.allowedPaymentMethods,
        merchantInfo: gpConfig.merchantInfo,
        transactionInfo: {
          countryCode: paypalConfig.region,
          currencyCode: summary.currencyCode,
          totalPriceStatus: 'FINAL',
          totalPrice: summary.numericAmount,
        },
      })
      const order = await createPayPalOrder(summary.planId, 'google_pay', getBillingPayload())
      const confirm = await googlepay.confirmOrder({
        orderId: order.orderId,
        paymentMethodData: paymentData.paymentMethodData,
      })
      if (confirm.status !== 'APPROVED') {
        throw new Error(`Paiement Google Pay non approuvé (${confirm.status}).`)
      }
      const captured = await capturePayPalOrder(
        order.orderId,
        summary.planId,
        'google_pay',
        getBillingPayload(),
      )
      setCompletedOrder({ orderId: captured.orderId, captureId: captured.captureId })
      setIsSuccessOpen(true)
    } catch (err: unknown) {
      setPaymentError(err instanceof Error ? err.message : 'Erreur Google Pay.')
    } finally {
      setIsProcessing(false)
    }
  }

  // Mount native Google Pay button when Google Pay panel is open & ready
  useEffect(() => {
    if (paymentMethod !== 'google_pay' || googlePayStatus !== 'ready') return
    const container = googlePayBtnContainerRef.current
    const paymentsClient = googlePayClientRef.current
    const gpConfig = googlePayConfigRef.current
    if (!container || !paymentsClient || !gpConfig) return
    container.innerHTML = ''
    const button = paymentsClient.createButton({
      buttonColor: 'black',
      buttonType: 'pay',
      buttonSizeMode: 'fill',
      buttonLocale: 'fr',
      allowedPaymentMethods: gpConfig.allowedPaymentMethods,
      onClick: () => {
        void handleGooglePayClick()
      },
    })
    container.appendChild(button)
  }, [paymentMethod, googlePayStatus, summary.planId, summary.numericAmount])

  function handleApplePayClick() {
    setPaymentError(null)
    const billingErrors = validateBillingOnly()
    if (Object.keys(billingErrors).length > 0) {
      setErrors(billingErrors)
      return
    }

    if (!window.ApplePaySession || !window.ApplePaySession.canMakePayments()) {
      setPaymentError(
        'Apple Pay est disponible uniquement sur Safari avec un appareil Apple compatible en HTTPS.',
      )
      return
    }
    const apConfig = applePayConfigRef.current
    if (!paypalSdk?.Applepay || !apConfig) {
      setPaymentError(applePayNote ?? "Apple Pay n'est pas encore disponible pour cette configuration.")
      return
    }

    try {
      const applepay = paypalSdk.Applepay()
      // Must call new ApplePaySession(...) + session.begin() synchronously inside user gesture
      const session = new window.ApplePaySession(4, {
        countryCode: apConfig.countryCode || paypalConfig.region,
        currencyCode: summary.currencyCode,
        merchantCapabilities: apConfig.merchantCapabilities,
        supportedNetworks: apConfig.supportedNetworks,
        total: {
          label: `${site.name} - ${summary.name}`,
          type: 'final',
          amount: summary.numericAmount,
        },
      })
      session.onvalidatemerchant = (event) => {
        applepay
          .validateMerchant({ validationUrl: event.validationURL })
          .then((res) => session.completeMerchantValidation(res.merchantSession))
          .catch(() => setPaymentError('Validation marchand Apple Pay impossible.'))
      }
      session.onpaymentauthorized = async (event) => {
        setIsProcessing(true)
        try {
          const order = await createPayPalOrder(summary.planId, 'apple_pay', getBillingPayload())
          await applepay.confirmOrder({
            orderId: order.orderId,
            token: event.payment.token,
          })
          const captured = await capturePayPalOrder(
            order.orderId,
            summary.planId,
            'apple_pay',
            getBillingPayload(),
          )
          session.completePayment(window.ApplePaySession!.STATUS_SUCCESS)
          setCompletedOrder({ orderId: captured.orderId, captureId: captured.captureId })
          setIsSuccessOpen(true)
        } catch (err: unknown) {
          session.completePayment(window.ApplePaySession!.STATUS_FAILURE)
          setPaymentError(err instanceof Error ? err.message : 'Paiement Apple Pay refusé.')
        } finally {
          setIsProcessing(false)
        }
      }
      session.oncancel = () => {
        setPaymentError('Paiement Apple Pay annulé.')
      }
      session.begin()
    } catch (err: unknown) {
      setPaymentError(err instanceof Error ? err.message : 'Erreur Apple Pay.')
    }
  }

  function updateField<K extends keyof BillingFormState>(key: K, value: BillingFormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
  }

  function validateForm(): FormErrors {
    const nextErrors: FormErrors = {}

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Veuillez renseigner le nom et prénom du gérant.'
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = "Veuillez renseigner le nom de l'établissement."
    }
    if (form.siret.trim()) {
      const siretDigits = form.siret.replace(/\s+/g, '')
      if (!/^\d{14}$/.test(siretDigits)) {
        nextErrors.siret = 'Le numéro SIRET doit contenir exactement 14 chiffres.'
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse email valide.'
    }
    if (form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone valide.'
    }
    if (paymentMethod === 'card') {
      const cardDigits = form.cardNumber.replace(/\D/g, '')
      if (cardDigits.length < 13 || cardDigits.length > 19 || !isValidLuhn(cardDigits)) {
        nextErrors.cardNumber = 'Numéro de carte bancaire invalide.'
      }
      const expiryMatch = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(form.cardExpiry.trim())
      if (!expiryMatch) {
        nextErrors.cardExpiry = "Format attendu : MM/AA."
      } else {
        const expMonth = Number.parseInt(expiryMatch[1] ?? '0', 10)
        const expYear = 2000 + Number.parseInt(expiryMatch[2] ?? '0', 10)
        const now = new Date()
        const currentYear = now.getFullYear()
        const currentMonth = now.getMonth() + 1
        if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
          nextErrors.cardExpiry = 'Cette carte est expirée.'
        }
      }
      if (!/^\d{3,4}$/.test(form.cardCvc.trim())) {
        nextErrors.cardCvc = 'Code CVC à 3 ou 4 chiffres requis.'
      }
      if (!form.cardHolder.trim()) {
        nextErrors.cardHolder = 'Veuillez saisir le nom inscrit sur la carte.'
      }
    }

    if (!form.termsAgree) {
      nextErrors.termsAgree =
        'Vous devez accepter les Conditions Générales de Vente et la Politique de confidentialité.'
    }

    return nextErrors
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (paymentMethod === 'card') {
      handleCardButtonClick()
    } else if (paymentMethod === 'google_pay') {
      void handleGooglePayClick()
    } else if (paymentMethod === 'apple_pay') {
      handleApplePayClick()
    } else {
      const billingErrors = validateBillingOnly()
      if (Object.keys(billingErrors).length > 0) {
        setErrors(billingErrors)
        return
      }
      setPaymentError('Utilisez le bouton PayPal officiel ci-dessus pour finaliser votre commande.')
    }
  }

  return (
    <Reveal className="w-full bg-mist-50">
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 md:px-8">
        {/* Stepper */}
        <div className="mb-10 w-full rounded-(--radius-panel) bg-white p-4 shadow-[0_10px_25px_-5px_rgba(15,118,110,0.06)] md:p-6">
          <div className="mx-auto max-w-3xl">
            <div className="relative flex items-center justify-between">
              {/* Step 1 */}
              <div className="z-10 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-white shadow-md">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="hidden flex-col sm:flex">
                  <span className="text-xs font-bold tracking-wider text-ink-600 uppercase">
                    Étape 1
                  </span>
                  <span className="text-base font-semibold text-ink-900">Forfait choisi</span>
                </div>
              </div>

              <div className="mx-2 h-0.5 flex-1 bg-brand-700" />

              {/* Step 2 */}
              <div className="z-10 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-800 text-white shadow-lg ring-4 ring-brand-200">
                  <span className="text-sm font-semibold">2</span>
                </div>
                <div className="hidden flex-col sm:flex">
                  <span className="text-xs font-bold tracking-wider text-brand-700 uppercase">
                    Étape 2 (En cours)
                  </span>
                  <span className="text-base font-semibold text-ink-900">
                    Coordonnées &amp; Paiement
                  </span>
                </div>
              </div>

              <div className="mx-2 h-0.5 flex-1 bg-mist-200" />

              {/* Step 3 */}
              <div className="z-10 flex items-center gap-2 opacity-60">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mist-100 text-ink-600">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="hidden flex-col sm:flex">
                  <span className="text-xs font-bold tracking-wider text-ink-600 uppercase">
                    Étape 3
                  </span>
                  <span className="text-base font-semibold text-ink-600">Confirmation</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Top Banner */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-700" />
            <h1 className="m-0 text-2xl font-semibold text-ink-900 md:text-[28px]">
              Finaliser votre commande sécurisée
            </h1>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-mist-100 px-4 py-1.5">
            <svg
              aria-hidden="true"
              className="h-4 w-4 text-brand-700"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <rect height="11" rx="2" width="18" x="3" y="11" />
              <path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-xs font-semibold tracking-wide text-ink-900">
              Chiffrement AES 256-bit vérifié
            </span>
          </div>
        </div>

        {/* 2-Column Checkout Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* LEFT COLUMN */}
          <form className="flex flex-col gap-6 lg:col-span-7" noValidate onSubmit={handleSubmit}>
            {/* Section 1: Billing */}
            <section className="rounded-(--radius-card) bg-white p-6 shadow-[0_10px_25px_-5px_rgba(15,118,110,0.08),0_8px_10px_-6px_rgba(15,118,110,0.04)] md:p-8">
              <div className="mb-4 flex items-center gap-3 pb-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist-100 font-bold text-brand-700">
                  1
                </div>
                <div>
                  <h2 className="m-0 text-lg font-semibold text-ink-900">
                    Informations de facturation de l&apos;établissement
                  </h2>
                  <p className="m-0 text-sm text-ink-600">
                    Vos données serviront à l&apos;édition de votre reçu fiscal et à votre dossier
                    client.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-ink-900" htmlFor="fullName">
                    Nom &amp; Prénom du gérant *
                  </label>
                  <input
                    className={errors.fullName ? inputErrorClass : inputBaseClass}
                    id="fullName"
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Ex. Thomas Renaud"
                    required
                    type="text"
                    value={form.fullName}
                  />
                  {errors.fullName && (
                    <span className="px-2 text-xs text-danger-700" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-ink-900" htmlFor="companyName">
                    Nom de l&apos;établissement / Raison sociale *
                  </label>
                  <input
                    className={errors.companyName ? inputErrorClass : inputBaseClass}
                    id="companyName"
                    onChange={(e) => updateField('companyName', e.target.value)}
                    placeholder="Ex. Boulangerie du Parc SARL"
                    required
                    type="text"
                    value={form.companyName}
                  />
                  {errors.companyName && (
                    <span className="px-2 text-xs text-danger-700" role="alert">
                      {errors.companyName}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-ink-900" htmlFor="siret">
                      Numéro SIRET
                    </label>
                    <span className="text-xs text-ink-600">Optionnel</span>
                  </div>
                  <input
                    className={errors.siret ? inputErrorClass : inputBaseClass}
                    id="siret"
                    onChange={(e) => updateField('siret', e.target.value)}
                    placeholder="14 chiffres (ex. 849 203 112 00021)"
                    type="text"
                    value={form.siret}
                  />
                  {errors.siret && (
                    <span className="px-2 text-xs text-danger-700" role="alert">
                      {errors.siret}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-ink-900" htmlFor="email">
                    Email de facturation *
                  </label>
                  <input
                    className={errors.email ? inputErrorClass : inputBaseClass}
                    id="email"
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="contact@mon-etablissement.fr"
                    required
                    type="email"
                    value={form.email}
                  />
                  {errors.email && (
                    <span className="px-2 text-xs text-danger-700" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-sm font-semibold text-ink-900" htmlFor="phone">
                    Téléphone direct *
                  </label>
                  <input
                    className={errors.phone ? inputErrorClass : inputBaseClass}
                    id="phone"
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="06 12 34 56 78"
                    required
                    type="tel"
                    value={form.phone}
                  />
                  {errors.phone && (
                    <span className="px-2 text-xs text-danger-700" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>
            </section>

            {/* Section 2: Payment Methods */}
            <section className="rounded-(--radius-card) bg-white p-6 shadow-[0_10px_25px_-5px_rgba(15,118,110,0.08),0_8px_10px_-6px_rgba(15,118,110,0.04)] md:p-8">
              <div className="mb-4 flex items-center gap-3 pb-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist-100 font-bold text-brand-700">
                  2
                </div>
                <div>
                  <h2 className="m-0 text-lg font-semibold text-ink-900">
                    Mode de règlement sécurisé
                  </h2>
                  <p className="m-0 text-sm text-ink-600">
                    Transaction chiffrée de bout en bout. Aucun numéro complet n&apos;est stocké.
                  </p>
                </div>
              </div>

              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="m-0 text-sm font-medium text-ink-600">Paiement instantané :</p>
                {paypalConfig.isConfigured && paypalConfig.sandbox && (
                  <span className="rounded-full bg-gold-100 px-3 py-0.5 text-xs font-semibold text-gold-900">
                    Mode Test — PayPal Sandbox
                  </span>
                )}
              </div>

              {paymentError && (
                <div
                  className="mb-4 rounded-xl border border-danger-700/30 bg-red-50 px-4 py-3 text-sm font-medium text-danger-700"
                  role="alert"
                >
                  {paymentError}
                </div>
              )}

              <div className="flex flex-col gap-3" role="radiogroup" aria-label="Moyen de paiement">
                {/* Card */}
                <div
                  className={`overflow-hidden rounded-xl bg-white transition-all ${
                    paymentMethod === 'card'
                      ? 'border-2 border-brand-700 shadow-sm'
                      : 'border border-mist-200 hover:border-brand-300'
                  }`}
                >
                  <button
                    aria-checked={paymentMethod === 'card'}
                    aria-expanded={paymentMethod === 'card'}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    onClick={() => setPaymentMethod('card')}
                    role="radio"
                    type="button"
                  >
                    <span className="text-base font-semibold text-ink-900">Carte bancaire</span>
                    <span className="flex items-center gap-3">
                      <span className="hidden sm:inline-flex">
                        <CardBrandLogos />
                      </span>
                      <ChevronIcon open={paymentMethod === 'card'} />
                    </span>
                  </button>

                  {paymentMethod === 'card' && paypalConfig.isConfigured ? (
                    <div className="flex flex-col gap-4 border-t border-mist-200 bg-brand-50/70 p-5 md:p-6">
                      <p className="m-0 text-xs text-ink-600">
                        Champs sécurisés hébergés par PayPal (conformité PCI).
                      </p>
                      <div className="flex flex-col gap-1.5">
                        <span className="text-sm font-semibold text-ink-900">
                          Numéro de carte bancaire
                        </span>
                        <div
                          id="paypal-card-number"
                          className={cardFieldWrapperClass}
                        />
                      </div>
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-sm font-semibold text-ink-900">
                            Date d&apos;expiration
                          </span>
                          <div
                            id="paypal-card-expiry"
                            className={cardFieldWrapperClass}
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <span className="text-sm font-semibold text-ink-900">
                            Cryptogramme (CVC)
                          </span>
                          <div
                            id="paypal-card-cvv"
                            className={cardFieldWrapperClass}
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <span className="text-sm font-semibold text-ink-900">
                          Nom inscrit sur la carte
                        </span>
                        <div
                          id="paypal-card-name"
                          className={cardFieldWrapperClass}
                        />
                      </div>
                      <button
                        className="mt-1 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-700 px-6 text-base font-semibold text-white shadow-md transition-all hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-60"
                        disabled={isProcessing || !cardFieldsReady}
                        onClick={handleCardButtonClick}
                        type="button"
                      >
                        <span>
                          {isProcessing
                            ? 'Traitement en cours...'
                            : `Payer ${summary.headlinePrice}`}
                        </span>
                      </button>
                      <PaymentPanelFooter />
                    </div>
                  ) : paymentMethod === 'card' && (
                    <div className="flex flex-col gap-4 border-t border-mist-200 bg-brand-50/70 p-5 md:p-6">
                      <div className="flex flex-col gap-1.5">
                        <label
                          className="flex items-center justify-between text-sm font-semibold text-ink-900"
                          htmlFor="cardNumber"
                        >
                          <span>Numéro de carte bancaire</span>
                          <svg
                            aria-hidden="true"
                            className="h-4 w-4 text-brand-700"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                          >
                            <rect height="11" rx="2" width="18" x="3" y="11" />
                            <path
                              d="M7 11V7a5 5 0 0110 0v4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </label>
                        <input
                          autoComplete="cc-number"
                          className={errors.cardNumber ? inputErrorClass : inputBaseClass}
                          id="cardNumber"
                          inputMode="numeric"
                          maxLength={19}
                          onChange={(e) =>
                            updateField('cardNumber', formatCardNumber(e.target.value))
                          }
                          placeholder="4532 •••• •••• 8890"
                          type="text"
                          value={form.cardNumber}
                        />
                        {errors.cardNumber && (
                          <span className="px-2 text-xs text-danger-700" role="alert">
                            {errors.cardNumber}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-sm font-semibold text-ink-900" htmlFor="cardExpiry">
                            Date d&apos;expiration
                          </label>
                          <input
                            autoComplete="cc-exp"
                            className={errors.cardExpiry ? inputErrorClass : inputBaseClass}
                            id="cardExpiry"
                            inputMode="numeric"
                            maxLength={5}
                            onChange={(e) =>
                              updateField('cardExpiry', formatExpiry(e.target.value))
                            }
                            placeholder="MM/AA"
                            type="text"
                            value={form.cardExpiry}
                          />
                          {errors.cardExpiry && (
                            <span className="px-2 text-xs text-danger-700" role="alert">
                              {errors.cardExpiry}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center justify-between">
                            <label className="text-sm font-semibold text-ink-900" htmlFor="cardCvc">
                              Cryptogramme (CVC)
                            </label>
                            <span
                              className="cursor-help text-xs text-ink-600"
                              title="3 chiffres au dos de votre carte"
                            >
                              ?
                            </span>
                          </div>
                          <input
                            autoComplete="cc-csc"
                            className={errors.cardCvc ? inputErrorClass : inputBaseClass}
                            id="cardCvc"
                            inputMode="numeric"
                            maxLength={4}
                            onChange={(e) =>
                              updateField('cardCvc', e.target.value.replace(/\D/g, '').slice(0, 4))
                            }
                            placeholder="•••"
                            type="password"
                            value={form.cardCvc}
                          />
                          {errors.cardCvc && (
                            <span className="px-2 text-xs text-danger-700" role="alert">
                              {errors.cardCvc}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-semibold text-ink-900" htmlFor="cardHolder">
                          Nom inscrit sur la carte
                        </label>
                        <input
                          autoComplete="cc-name"
                          className={errors.cardHolder ? inputErrorClass : inputBaseClass}
                          id="cardHolder"
                          onChange={(e) => updateField('cardHolder', e.target.value.toUpperCase())}
                          placeholder="Ex. THOMAS RENAUD"
                          type="text"
                          value={form.cardHolder}
                        />
                        {errors.cardHolder && (
                          <span className="px-2 text-xs text-danger-700" role="alert">
                            {errors.cardHolder}
                          </span>
                        )}
                      </div>
                      <button
                        className="mt-1 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-700 px-6 text-base font-semibold text-white shadow-md transition-all hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-60"
                        disabled={isProcessing}
                        onClick={handleCardButtonClick}
                        type="button"
                      >
                        <span>
                          {isProcessing
                            ? 'Traitement en cours...'
                            : `Payer ${summary.headlinePrice}`}
                        </span>
                      </button>
                      <PaymentPanelFooter />
                    </div>
                  )}
                </div>

                {/* PayPal */}
                <div
                  className={`overflow-hidden rounded-xl bg-white transition-all ${
                    paymentMethod === 'paypal'
                      ? 'border-2 border-brand-700 shadow-sm'
                      : 'border border-mist-200 hover:border-brand-300'
                  }`}
                >
                  <button
                    aria-checked={paymentMethod === 'paypal'}
                    aria-expanded={paymentMethod === 'paypal'}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    onClick={() => setPaymentMethod('paypal')}
                    role="radio"
                    type="button"
                  >
                    <span className="text-base font-semibold text-ink-900">PayPal</span>
                    <span className="flex items-center gap-3">
                      <PayPalBrandLogo />
                      <ChevronIcon open={paymentMethod === 'paypal'} />
                    </span>
                  </button>

                  {paymentMethod === 'paypal' && (
                    <div className="flex flex-col gap-3 border-t border-mist-200 bg-brand-50/70 p-5 md:p-6">
                      <p className="m-0 text-sm text-ink-600">
                        Réglez en toute sécurité avec votre compte PayPal ou votre carte liée à
                        PayPal.
                      </p>
                      <PayPalButtonContainer
                        id="paypal-button-container"
                        placeholder="Le bouton PayPal officiel s'affichera ici lors de la connexion au SDK PayPal."
                      />
                      <PaymentPanelFooter />
                    </div>
                  )}
                </div>

                {/* Google Pay */}
                <div
                  className={`overflow-hidden rounded-xl bg-white transition-all ${
                    paymentMethod === 'google_pay'
                      ? 'border-2 border-brand-700 shadow-sm'
                      : 'border border-mist-200 hover:border-brand-300'
                  }`}
                >
                  <button
                    aria-checked={paymentMethod === 'google_pay'}
                    aria-expanded={paymentMethod === 'google_pay'}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    onClick={() => setPaymentMethod('google_pay')}
                    role="radio"
                    type="button"
                  >
                    <span className="text-base font-semibold text-ink-900">Google Pay</span>
                    <span className="flex items-center gap-3">
                      <GooglePayBadge />
                      <ChevronIcon open={paymentMethod === 'google_pay'} />
                    </span>
                  </button>

                  {paymentMethod === 'google_pay' && (
                    <div className="flex flex-col gap-4 border-t border-mist-200 bg-white p-5 md:p-6">
                      {googlePayStatus === 'ready' ? (
                        <div className="w-full max-w-xs" ref={googlePayBtnContainerRef} />
                      ) : (
                        <button
                          className="flex h-12 w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-lg bg-black px-6 text-base font-medium text-white shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                          disabled={isProcessing || googlePayStatus === 'loading'}
                          onClick={() => void handleGooglePayClick()}
                          type="button"
                        >
                          <GooglePayBadge />
                        </button>
                      )}
                      {googlePayNote && (
                        <p className="m-0 text-xs text-ink-600">{googlePayNote}</p>
                      )}
                      <PaymentPanelFooter />
                    </div>
                  )}
                </div>

                {/* Apple Pay */}
                <div
                  className={`overflow-hidden rounded-xl bg-white transition-all ${
                    paymentMethod === 'apple_pay'
                      ? 'border-2 border-brand-700 shadow-sm'
                      : 'border border-mist-200 hover:border-brand-300'
                  }`}
                >
                  <button
                    aria-checked={paymentMethod === 'apple_pay'}
                    aria-expanded={paymentMethod === 'apple_pay'}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    onClick={() => setPaymentMethod('apple_pay')}
                    role="radio"
                    type="button"
                  >
                    <span className="text-base font-semibold text-ink-900">Apple Pay</span>
                    <span className="flex items-center gap-3">
                      <ApplePayBadge />
                      <ChevronIcon open={paymentMethod === 'apple_pay'} />
                    </span>
                  </button>

                  {paymentMethod === 'apple_pay' && (
                    <div className="flex flex-col gap-4 border-t border-mist-200 bg-white p-5 md:p-6">
                      <button
                        aria-label="Payer avec Apple Pay"
                        className="flex h-12 w-full max-w-xs cursor-pointer items-center justify-center gap-1 rounded-lg bg-black px-6 text-white shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        disabled={isProcessing || applePayStatus === 'loading'}
                        onClick={handleApplePayClick}
                        type="button"
                      >
                        <svg
                          aria-hidden="true"
                          className="-mt-0.5 h-5 w-auto"
                          fill="currentColor"
                          viewBox="0 0 20 24"
                        >
                          <path d="M16.12 12.66c-.02-2.28 1.86-3.38 1.94-3.43-1.06-1.55-2.71-1.76-3.3-1.78-1.4-.14-2.74.83-3.45.83-.72 0-1.82-.81-2.99-.79-1.54.02-2.96.9-3.75 2.28-1.6 2.78-.41 6.9 1.15 9.15.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.78.74 2.99.72 1.24-.02 2.02-1.12 2.77-2.22.87-1.28 1.23-2.51 1.25-2.58-.03-.01-2.42-.93-2.44-3.74zM13.86 5.95c.63-.77 1.06-1.83.94-2.9-.91.04-2.02.61-2.67 1.37-.58.67-1.09 1.75-.96 2.79 1.02.08 2.06-.52 2.69-1.26z" />
                        </svg>
                        <span className="text-xl font-medium tracking-tight">Pay</span>
                      </button>
                      {applePayNote && (
                        <p className="m-0 text-xs text-ink-600">{applePayNote}</p>
                      )}
                      <PaymentPanelFooter />
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Section 3: Reassurance, Consent & Submit */}
            <section className="flex flex-col gap-4">
              <div className="flex items-start gap-4 rounded-2xl bg-mist-100/80 p-4 shadow-sm md:p-6">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="m-0 text-base font-semibold text-ink-900">
                    Garantie &amp; Sécurité Totale
                  </h3>
                  <p className="m-0 text-sm text-ink-600">
                    Paiement 100% sécurisé avec chiffrement SSL 256 bits. Prélèvement mensuel sans
                    engagement de durée, résiliable en un clic à tout moment depuis votre espace
                    client ou par simple email.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="flex cursor-pointer items-start gap-2.5 px-1 select-none">
                  <input
                    checked={form.termsAgree}
                    className="peer sr-only"
                    id="termsAgree"
                    onChange={(e) => updateField('termsAgree', e.target.checked)}
                    required
                    type="checkbox"
                  />
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-white shadow-[inset_0_0_0_2px_var(--color-brand-700)] transition-all peer-checked:bg-brand-700">
                    {form.termsAgree && (
                      <svg
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={3}
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span className="text-sm text-ink-900">
                    J&apos;accepte les{' '}
                    <Link
                      className="font-semibold text-plum-700 hover:underline"
                      to="/politique-de-confidentialite"
                    >
                      Conditions Générales de Vente
                    </Link>{' '}
                    et la{' '}
                    <Link
                      className="font-semibold text-plum-700 hover:underline"
                      to="/politique-de-confidentialite"
                    >
                      Politique de confidentialité
                    </Link>{' '}
                    de {site.name}.
                  </span>
                </label>
                {errors.termsAgree && (
                  <span className="px-2 text-xs text-danger-700" role="alert">
                    {errors.termsAgree}
                  </span>
                )}
              </div>

              <p className="m-0 text-center text-xs font-semibold text-ink-600">
                Déploiement immédiat de l&apos;équipe technique sous 24h ouvrées
              </p>
            </section>
          </form>

          {/* RIGHT COLUMN: Order Summary */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-(--radius-card) bg-white p-6 shadow-[0_10px_25px_-5px_rgba(15,118,110,0.08),0_8px_10px_-6px_rgba(15,118,110,0.04)] md:p-8">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-ink-600 uppercase">
                  Récapitulatif
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-plum-50 px-3 py-1 text-xs font-bold text-plum-800">
                  <span className="h-2 w-2 rounded-full bg-plum-700" />
                  Formule sélectionnée
                </span>
              </div>

              <div className="mb-4 pb-4">
                <h2 className="m-0 mb-1 text-xl font-semibold text-ink-900">{summary.name}</h2>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold text-brand-700">{summary.headlinePrice}</span>
                  <span className="text-base text-ink-600">{summary.period}</span>
                </div>
                <span className="mt-1 inline-block text-xs font-semibold text-brand-700">
                  Sans engagement - Aucun frais de dossier
                </span>
              </div>

              <div className="mb-4 py-4">
                <span className="mb-3 block text-sm font-bold text-ink-900">
                  Inclus dès validation :
                </span>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {summary.features.map((feature) => (
                    <li className="flex items-start gap-2" key={feature}>
                      <svg
                        aria-hidden="true"
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-sm text-ink-900">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-4 flex flex-col gap-1.5 py-4">
                <div className="flex items-center justify-between text-sm text-ink-600">
                  <span>Sous-total mensuel HT</span>
                  <span className="font-semibold text-ink-900">{summary.subtotalLabel}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-ink-600">
                  <span>TVA légale (20%)</span>
                  <span className="font-semibold text-ink-900">{summary.tvaLabel}</span>
                </div>
                <div className="flex items-center justify-between pt-2 text-base font-bold text-ink-900">
                  <span>Total TTC à régler aujourd&apos;hui</span>
                  <span className="text-xl font-bold text-brand-700">{summary.totalLabel}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-brand-50 p-4">
                <svg
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 text-gold-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-ink-900">
                    Garantie Déploiement 7 Jours
                  </span>
                  <span className="text-sm text-ink-600">
                    Activation sous 7 jours ouvrés ou remboursement intégral immédiat.
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-(--radius-card) bg-brand-50/80 p-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center text-gold-600">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <svg
                      aria-hidden="true"
                      className="h-[18px] w-[18px]"
                      fill="currentColor"
                      key={index}
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-bold text-ink-900">4.9 / 5</span>
              </div>
              <span className="text-sm text-ink-600">+380 commerçants accompagnés</span>
            </div>
          </aside>
        </div>
      </div>

      {/* Confirmation Modal */}
      {isSuccessOpen && (
        <div
          aria-labelledby="checkout-success-title"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/60 p-4 backdrop-blur-sm"
          role="dialog"
        >
          <div className="flex w-full max-w-md flex-col items-center rounded-(--radius-card) bg-white p-8 text-center shadow-[0_24px_48px_-12px_rgba(202,138,4,0.28)]">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-mist-100 text-brand-700">
              <svg
                aria-hidden="true"
                className="h-9 w-9"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <h2 className="m-0 mb-2 text-xl font-semibold text-ink-900" id="checkout-success-title">
              Commande validée avec succès !
            </h2>
            <p className="mb-4 text-base text-ink-600">
              Votre paiement est validé. Votre expert dédié prend en charge votre établissement sous
              24h ouvrées. Un email récapitulatif vous a été envoyé.
            </p>
            {completedOrder && (
              <div className="mb-6 w-full rounded-xl bg-mist-50 px-4 py-3 text-left text-xs text-ink-600">
                <div>
                  <strong className="text-ink-900">Commande :</strong> {completedOrder.orderId}
                </div>
                {completedOrder.captureId && (
                  <div>
                    <strong className="text-ink-900">Transaction :</strong>{' '}
                    {completedOrder.captureId}
                  </div>
                )}
              </div>
            )}
            <Link
              className="w-full rounded-full bg-brand-700 py-3 text-center text-sm font-semibold text-white transition-all hover:bg-brand-800"
              to="/"
            >
              Retourner à l&apos;accueil
            </Link>
          </div>
        </div>
      )}
    </Reveal>
  )
}