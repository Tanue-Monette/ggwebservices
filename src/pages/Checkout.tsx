import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { plans, type Plan } from '@/config/pricing'
import { site } from '@/config/site'
import { Reveal } from '@/design-system/components/Reveal'

type PaymentMethod = 'card' | 'sepa'

type BillingFormState = {
  fullName: string
  companyName: string
  siret: string
  email: string
  phone: string
  address: string
  cardNumber: string
  cardExpiry: string
  cardCvc: string
  cardHolder: string
  iban: string
  bic: string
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

function formatIban(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 34)
  return cleaned.replace(/(.{4})(?=.)/g, '$1 ')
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

const inputBaseClass =
  'w-full rounded-full bg-white px-5 py-3 text-base text-ink-900 placeholder:text-ink-600/60 shadow-[inset_0_0_0_1.5px_var(--color-mist-200)] focus:shadow-[0_0_0_3px_var(--color-brand-200),inset_0_0_0_1.5px_var(--color-brand-700)] outline-none transition-all'

const inputErrorClass =
  'w-full rounded-full bg-white px-5 py-3 text-base text-ink-900 placeholder:text-ink-600/60 shadow-[inset_0_0_0_1.5px_var(--color-danger-700)] focus:shadow-[0_0_0_3px_rgb(185_28_28_/_0.2),inset_0_0_0_1.5px_var(--color-danger-700)] outline-none transition-all'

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

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [isSuccessOpen, setIsSuccessOpen] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [form, setForm] = useState<BillingFormState>({
    fullName: '',
    companyName: '',
    siret: '',
    email: '',
    phone: '',
    address: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardHolder: '',
    iban: '',
    bic: '',
    termsAgree: false,
  })

  useEffect(() => {
    document.title = `${site.name} – Paiement`
  }, [])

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
    if (!form.address.trim()) {
      nextErrors.address = "Veuillez renseigner l'adresse postale de l'activité."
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
    } else {
      const ibanClean = form.iban.replace(/\s+/g, '').toUpperCase()
      if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(ibanClean)) {
        nextErrors.iban = 'Format IBAN invalide (ex. FR76...).'
      }
      const bicClean = form.bic.replace(/\s+/g, '').toUpperCase()
      if (!/^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(bicClean)) {
        nextErrors.bic = 'Code BIC / SWIFT invalide (8 ou 11 caractères).'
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
    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setIsSuccessOpen(true)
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

                <div className="flex flex-col gap-1.5">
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

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-ink-900" htmlFor="address">
                    Adresse postale de l&apos;activité *
                  </label>
                  <input
                    className={errors.address ? inputErrorClass : inputBaseClass}
                    id="address"
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="12 Rue de la République, 75001 Paris"
                    required
                    type="text"
                    value={form.address}
                  />
                  {errors.address && (
                    <span className="px-2 text-xs text-danger-700" role="alert">
                      {errors.address}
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

              <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                <label className="cursor-pointer">
                  <input
                    checked={paymentMethod === 'card'}
                    className="peer sr-only"
                    name="payment_method"
                    onChange={() => setPaymentMethod('card')}
                    type="radio"
                    value="card"
                  />
                  <div className="flex h-full flex-col justify-between rounded-2xl bg-brand-50 p-4 transition-all peer-checked:bg-mist-100 peer-checked:shadow-[inset_0_0_0_2px_var(--color-brand-700)]">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-[inset_0_0_0_1.5px_var(--color-brand-700)]">
                          {paymentMethod === 'card' && (
                            <span className="h-2 w-2 rounded-full bg-brand-700" />
                          )}
                        </span>
                        <span className="text-sm font-bold text-ink-900">Carte Bancaire</span>
                      </div>
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-brand-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <rect height="14" rx="2" width="20" x="2" y="5" />
                        <path d="M2 10h20" />
                      </svg>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-white px-2 py-0.5 text-[11px] font-bold text-ink-900">
                        CB
                      </span>
                      <span className="rounded bg-white px-2 py-0.5 text-[11px] font-bold text-ink-900">
                        VISA
                      </span>
                      <span className="rounded bg-white px-2 py-0.5 text-[11px] font-bold text-ink-900">
                        MASTERCARD
                      </span>
                    </div>
                  </div>
                </label>

                <label className="cursor-pointer">
                  <input
                    checked={paymentMethod === 'sepa'}
                    className="peer sr-only"
                    name="payment_method"
                    onChange={() => setPaymentMethod('sepa')}
                    type="radio"
                    value="sepa"
                  />
                  <div className="flex h-full flex-col justify-between rounded-2xl bg-brand-50 p-4 transition-all peer-checked:bg-mist-100 peer-checked:shadow-[inset_0_0_0_2px_var(--color-brand-700)]">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-[inset_0_0_0_1.5px_var(--color-mist-200)]">
                          {paymentMethod === 'sepa' && (
                            <span className="h-2 w-2 rounded-full bg-brand-700" />
                          )}
                        </span>
                        <span className="text-sm font-bold text-ink-900">
                          Prélèvement SEPA / Virement
                        </span>
                      </div>
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-ink-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span className="text-sm text-ink-600">
                      Idéal pour les entreprises &amp; sociétés
                    </span>
                  </div>
                </label>
              </div>

              {paymentMethod === 'card' ? (
                <div className="flex flex-col gap-4 rounded-2xl bg-brand-50 p-6">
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
                        <path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </label>
                    <div className="relative">
                      <input
                        autoComplete="cc-number"
                        className={errors.cardNumber ? inputErrorClass : inputBaseClass}
                        id="cardNumber"
                        inputMode="numeric"
                        maxLength={19}
                        onChange={(e) => updateField('cardNumber', formatCardNumber(e.target.value))}
                        placeholder="4532 •••• •••• 8890"
                        type="text"
                        value={form.cardNumber}
                      />
                    </div>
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
                        onChange={(e) => updateField('cardExpiry', formatExpiry(e.target.value))}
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
                </div>
              ) : (
                <div className="flex flex-col gap-4 rounded-2xl bg-brand-50 p-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-ink-900" htmlFor="iban">
                      IBAN de l&apos;établissement
                    </label>
                    <input
                      className={errors.iban ? inputErrorClass : inputBaseClass}
                      id="iban"
                      onChange={(e) => updateField('iban', formatIban(e.target.value))}
                      placeholder="FR76 •••• •••• •••• •••• •••• •••"
                      type="text"
                      value={form.iban}
                    />
                    {errors.iban && (
                      <span className="px-2 text-xs text-danger-700" role="alert">
                        {errors.iban}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-ink-900" htmlFor="bic">
                      Code BIC / SWIFT
                    </label>
                    <input
                      className={errors.bic ? inputErrorClass : inputBaseClass}
                      id="bic"
                      maxLength={11}
                      onChange={(e) =>
                        updateField(
                          'bic',
                          e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 11),
                        )
                      }
                      placeholder="BNPAFRPPXXX"
                      type="text"
                      value={form.bic}
                    />
                    {errors.bic && (
                      <span className="px-2 text-xs text-danger-700" role="alert">
                        {errors.bic}
                      </span>
                    )}
                  </div>

                  <p className="m-0 text-sm text-ink-600">
                    Mandat de prélèvement interentreprises B2B / SEPA Core certifié conforme aux
                    normes bancaires européennes.
                  </p>
                </div>
              )}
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

              <div className="pt-2">
                <button
                  className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gold-600 text-base font-semibold text-ink-900 shadow-[0_20px_32px_-8px_rgba(202,138,4,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-500 active:translate-y-0"
                  type="submit"
                >
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Valider et payer ma commande</span>
                </button>
                <p className="mt-2 text-center text-xs font-semibold text-ink-600">
                  Déploiement immédiat de l&apos;équipe technique sous 24h ouvrées
                </p>
              </div>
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
            <p className="mb-6 text-base text-ink-600">
              Votre paiement est validé. Votre expert dédié prend en charge votre établissement sous
              24h ouvrées. Un email récapitulatif vous a été envoyé.
            </p>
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