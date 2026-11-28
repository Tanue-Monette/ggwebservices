import { useState, type ReactNode } from 'react'
import { plans } from '@/config/pricing'
import { Accordion } from '@/design-system/components/Accordion'
import { Badge } from '@/design-system/components/Badge'
import { Button } from '@/design-system/components/Button'
import { Checkbox } from '@/design-system/components/Checkbox'
import { Field } from '@/design-system/components/Field'
import { MapEmbed } from '@/design-system/components/MapEmbed'
import { NewsletterBand } from '@/design-system/components/NewsletterBand'
import { OrderSummary } from '@/design-system/components/OrderSummary'
import { PayPalButtonContainer } from '@/design-system/components/PayPalButtonContainer'
import { PricingCard } from '@/design-system/components/PricingCard'
import { ReviewStars } from '@/design-system/components/ReviewStars'
import { Section } from '@/design-system/components/Section'
import { ServiceCard } from '@/design-system/components/ServiceCard'
import { checkoutSteps } from '@/design-system/components/checkoutSteps'
import { Stepper } from '@/design-system/components/Stepper'
import { StatusScreen, type StatusVariant } from '@/design-system/components/StatusScreen'
import { TextareaField } from '@/design-system/components/TextareaField'
import { Blob, ContourLines, DotGrid, PinPulse, WaveDivider } from '@/design-system/decor'

type Swatch = {
  name: string
  hex: string
  role: string
  className: string
}

const swatches: Swatch[] = [
  { name: 'brand-700', hex: '#0F766E', role: 'Primary', className: 'bg-brand-700' },
  { name: 'brand-900', hex: '#134E4A', role: 'Dark band', className: 'bg-brand-900' },
  { name: 'plum-700', hex: '#A21CAF', role: 'Secondary', className: 'bg-plum-700' },
  { name: 'gold-600', hex: '#CA8A04', role: 'Accent CTA', className: 'bg-gold-600' },
  { name: 'mist-50', hex: '#F6FBFA', role: 'Page background', className: 'bg-mist-50' },
  { name: 'mist-100', hex: '#E0F5F1', role: 'Tinted surface', className: 'bg-mist-100' },
  { name: 'mist-200', hex: '#CDE6E2', role: 'Border', className: 'bg-mist-200' },
  { name: 'ink-900', hex: '#0F2A28', role: 'Primary text', className: 'bg-ink-900' },
  { name: 'ink-600', hex: '#4B5F5D', role: 'Secondary text', className: 'bg-ink-600' },
  { name: 'success-700', hex: '#15803D', role: 'Success', className: 'bg-success-700' },
  { name: 'danger-700', hex: '#B91C1C', role: 'Danger', className: 'bg-danger-700' },
]

const typeScale = [
  {
    label: 'Display',
    className: 'text-(length:--text-display) font-bold leading-[1.1] tracking-tight',
    sample: 'Soyez visible localement',
  },
  {
    label: 'H1',
    className: 'text-(length:--text-h1) font-bold leading-[1.15]',
    sample: 'Services de visibilité',
  },
  {
    label: 'H2',
    className: 'text-(length:--text-h2) font-bold leading-tight',
    sample: 'Nos offres',
  },
  { label: 'H3', className: 'text-xl font-semibold', sample: 'Google Business Profile' },
  { label: 'Body large', className: 'text-lg', sample: 'Texte d’introduction un peu plus grand.' },
  { label: 'Body', className: 'text-base', sample: 'Corps de texte à 16 px minimum.' },
  { label: 'Small', className: 'text-sm', sample: 'Texte secondaire à 14 px.' },
  { label: 'Caption', className: 'text-xs font-medium', sample: 'Légende à 12 px.' },
]

function ShowcaseBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-6 border-b border-mist-200 py-12 last:border-b-0">
      <h2 className="text-(length:--text-h2) font-bold leading-tight">{title}</h2>
      {children}
    </section>
  )
}

function StateLabel({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-xs font-medium text-ink-600">{children}</p>
}

function IconMark() {
  return (
    <svg className="size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="10" r="2.5" fill="currentColor" />
    </svg>
  )
}

export function DesignSystemPage() {
  const [loadingDemo, setLoadingDemo] = useState(false)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 lg:px-16">
      <header className="mb-10 max-w-[60ch]">
        <p className="text-sm font-medium text-brand-700">Dev only · /design-system</p>
        <h1 className="mt-2 text-(length:--text-h1) font-bold leading-[1.15]">Design system</h1>
        <p className="mt-3 text-ink-600">
          Phases A–C : fondations, composants de base, checkout et contenu. Navbar, Footer et
          SkipLink sont dans le layout autour de cette page.
        </p>
      </header>

      <ShowcaseBlock title="Couleurs">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {swatches.map((swatch) => (
            <li
              key={swatch.name}
              className="overflow-hidden rounded-lg border border-mist-200 bg-white shadow-sm"
            >
              <div className={`h-20 ${swatch.className}`} />
              <div className="flex flex-col gap-0.5 p-4">
                <p className="font-semibold">{swatch.name}</p>
                <p className="text-sm text-ink-600">{swatch.hex}</p>
                <p className="text-sm text-ink-600">{swatch.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </ShowcaseBlock>

      <ShowcaseBlock title="Typographie">
        <ul className="flex flex-col gap-6">
          {typeScale.map((item) => (
            <li key={item.label} className="max-w-[60ch]">
              <p className="mb-1 text-xs font-medium text-ink-600">{item.label}</p>
              <p className={item.className}>{item.sample}</p>
            </li>
          ))}
        </ul>
      </ShowcaseBlock>

      <ShowcaseBlock title="Espacement, rayons et ombres">
        <div className="flex flex-col gap-8">
          <div>
            <p className="mb-3 text-sm font-semibold">Espacement (échelle 4 px)</p>
            <div className="flex flex-wrap items-end gap-3">
              {[1, 2, 3, 4, 6, 8, 11, 12, 13, 16].map((n) => (
                <div key={n} className="flex flex-col items-center gap-2">
                  <div className="bg-brand-700" style={{ width: n * 4, height: n * 4 }} />
                  <span className="text-xs text-ink-600">{n}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 grid size-13 place-items-center rounded-xl bg-brand-100 text-sm font-semibold text-brand-700">
              13
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold">Rayons</p>
            <div className="flex flex-wrap gap-4">
              {(
                [
                  ['rounded-sm', 'sm'],
                  ['rounded-md', 'md'],
                  ['rounded-lg', 'lg'],
                  ['rounded-xl', 'xl'],
                  ['rounded-card', 'card'],
                  ['rounded-panel', 'panel'],
                  ['rounded-full', 'full'],
                ] as const
              ).map(([cls, label]) => (
                <div
                  key={label}
                  className={`grid h-16 w-24 place-items-center border-2 border-brand-700 bg-brand-50 text-sm font-medium ${cls}`}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold">Ombres</p>
            <div className="flex flex-wrap gap-6">
              {(
                [
                  ['shadow-sm', 'sm'],
                  ['shadow-md', 'md'],
                  ['shadow-lg', 'lg'],
                ] as const
              ).map(([cls, label]) => (
                <div
                  key={label}
                  className={`grid h-20 w-36 place-items-center rounded-lg bg-white text-sm font-medium ${cls}`}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock title="Primitives décoratives">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="relative h-48 overflow-hidden rounded-lg border border-mist-200 bg-mist-50">
            <Blob tone="brand" className="top-4 left-8 size-32" />
            <p className="relative z-10 p-4 text-sm font-semibold">Blob</p>
          </div>
          <div className="relative h-48 overflow-hidden rounded-lg border border-mist-200 bg-white">
            <DotGrid className="inset-0" />
            <p className="relative z-10 p-4 text-sm font-semibold">DotGrid</p>
          </div>
          <div className="relative h-48 overflow-hidden rounded-lg border border-mist-200 bg-mist-50">
            <ContourLines className="bottom-0 left-0 w-full" />
            <p className="relative z-10 p-4 text-sm font-semibold">ContourLines</p>
          </div>
          <div className="relative h-48 overflow-hidden rounded-lg border border-mist-200 bg-mist-50">
            <PinPulse className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <p className="relative z-10 p-4 text-sm font-semibold">PinPulse</p>
          </div>
          <div className="relative col-span-full overflow-hidden rounded-lg border border-mist-200 bg-brand-700">
            <p className="relative z-10 p-4 text-sm font-semibold text-white">WaveDivider</p>
            <WaveDivider className="text-mist-50" />
          </div>
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock title="Section — rich vs calm">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Section
            background="hero"
            decor="rich"
            className="rounded-lg border border-mist-200"
            decoration={
              <>
                <Blob tone="brand" className="-top-8 -right-8 size-40" />
                <DotGrid className="inset-0 opacity-40" />
                <PinPulse className="absolute right-8 bottom-8" />
              </>
            }
          >
            <p className="text-sm font-semibold text-brand-700">decor=&quot;rich&quot;</p>
          </Section>
          <Section
            background="hero"
            decor="calm"
            className="rounded-lg border border-mist-200"
            decoration={
              <>
                <Blob tone="brand" className="-top-8 -right-8 size-40" />
                <DotGrid className="inset-0 opacity-40" />
                <PinPulse className="absolute right-8 bottom-8" />
              </>
            }
          >
            <p className="text-sm font-semibold text-brand-700">decor=&quot;calm&quot;</p>
          </Section>
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock title="Button">
        <div className="flex flex-col gap-8">
          <div>
            <StateLabel>Variantes · md</StateLabel>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="accent">Accent</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </div>
          <div>
            <StateLabel>Taille lg</StateLabel>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="lg">
                Primary lg
              </Button>
              <Button variant="ghost" size="lg">
                Ghost lg
              </Button>
            </div>
          </div>
          <div>
            <StateLabel>États</StateLabel>
            <div className="flex flex-wrap gap-3">
              <Button disabled>Disabled</Button>
              <Button
                loading={loadingDemo}
                onClick={() => {
                  setLoadingDemo(true)
                  window.setTimeout(() => setLoadingDemo(false), 1500)
                }}
              >
                Loading
              </Button>
              <Button href="#contenu-principal" variant="secondary">
                Lien (href)
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-600">
              Tabulez ici pour vérifier le focus ring (`outline-brand-700`).
            </p>
          </div>
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock title="Field, TextareaField, Checkbox">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Field label="Nom" name="name" autoComplete="name" placeholder="Jeanne Dupont" />
          <Field
            label="E-mail"
            name="email-demo"
            type="email"
            autoComplete="email"
            hint="Nous ne partageons jamais votre adresse."
          />
          <Field
            label="E-mail (erreur)"
            name="email-error"
            type="email"
            defaultValue="pas-une-adresse"
            error="Entrez une adresse e-mail valide"
          />
          <Field label="Disabled" name="disabled" disabled defaultValue="Non modifiable" />
          <TextareaField
            label="Message"
            name="message"
            hint="Décrivez votre besoin en quelques lignes."
            className="md:col-span-2"
          />
          <TextareaField
            label="Message (erreur)"
            name="message-error"
            error="Le message doit contenir au moins 20 caractères."
            className="md:col-span-2"
          />
          <Checkbox label="J’accepte d’être recontacté" name="consent" />
          <Checkbox
            label="Case en erreur"
            name="consent-error"
            error="Cochez cette case pour continuer."
          />
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock title="Badge">
        <div className="flex flex-wrap gap-3">
          <Badge tone="neutral">Neutral</Badge>
          <Badge tone="brand">Brand</Badge>
          <Badge tone="plum">Plum</Badge>
          <Badge tone="gold">Gold</Badge>
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock title="ServiceCard">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            tone="brand"
            icon={<IconMark />}
            title="[TITRE SERVICE 1]"
            text="[DESCRIPTION SERVICE 1 — placeholder]"
            href="/services"
          />
          <ServiceCard
            tone="plum"
            icon={<IconMark />}
            title="[TITRE SERVICE 2]"
            text="[DESCRIPTION SERVICE 2 — placeholder]"
            href="/services"
          />
          <ServiceCard
            tone="gold"
            icon={<IconMark />}
            title="[TITRE SERVICE 3]"
            text="[DESCRIPTION SERVICE 3 — placeholder]"
            href="/services"
          />
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock title="PricingCard">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              name={plan.name}
              price={plan.price}
              period={`${plan.currency} · ${plan.period}`}
              description={plan.description}
              features={plan.features}
              ctaLabel={plan.ctaLabel}
              ctaHref={plan.ctaHref}
              recommended={plan.recommended}
            />
          ))}
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock title="ReviewStars">
        <div className="flex flex-col gap-4">
          <ReviewStars value={4.8} />
          <ReviewStars value={5} />
          <ReviewStars value={3} />
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock title="MapEmbed">
        <MapEmbed
          title="Emplacement de l’entreprise (placeholder)"
          src=""
          fallbackHref="https://maps.google.com"
          placeholderCaption="Google Maps — [VOTRE ADRESSE]"
        />
      </ShowcaseBlock>

      <ShowcaseBlock title="NewsletterBand">
        <div className="-mx-4 overflow-hidden rounded-lg md:-mx-6 lg:-mx-16">
          <NewsletterBand
            onSubmit={async () => {
              await new Promise((resolve) => window.setTimeout(resolve, 600))
            }}
          />
        </div>
        <p className="text-sm text-ink-600">
          Soumettez une adresse invalide pour `role=&quot;alert&quot;`, une adresse valide pour{' '}
          `role=&quot;status&quot;`.
        </p>
      </ShowcaseBlock>

      <ShowcaseBlock title="Layout chrome">
        <ul className="list-disc space-y-2 pl-5 text-ink-600">
          <li>
            <strong className="font-semibold text-ink-900">SkipLink</strong> — premier focusable
            (« Aller au contenu »).
          </li>
          <li>
            <strong className="font-semibold text-ink-900">Navbar</strong> — en haut de page ;
            réduit la fenêtre sous 768 px, ouvrez le menu (`dialog`), Esc pour fermer, focus rendu
            au bouton.
          </li>
          <li>
            <strong className="font-semibold text-ink-900">Footer</strong> — en bas de page, données
            depuis `src/config/site.ts`.
          </li>
        </ul>
      </ShowcaseBlock>

      <ShowcaseBlock title="Stepper">
        <div className="flex flex-col gap-8">
          {checkoutSteps.map((_, index) => (
            <div key={checkoutSteps[index].id}>
              <StateLabel>
                Étape {index + 1} — {checkoutSteps[index].label}
              </StateLabel>
              <Stepper steps={checkoutSteps} currentIndex={index} />
            </div>
          ))}
        </div>
      </ShowcaseBlock>

      <ShowcaseBlock title="OrderSummary">
        <p className="text-sm text-ink-600">
          Sous 768 px : panneau repliable (`details`). Au-dessus : toujours ouvert. Valeurs =
          placeholders string uniquement.
        </p>
        <OrderSummary
          planName={plans[1]?.name ?? '[NOM DU PLAN]'}
          period={plans[1]?.period ?? '[PÉRIODE]'}
          subtotal="[SOUS-TOTAL]"
          taxes="[TAXES]"
          total="[TOTAL]"
          currency={plans[1]?.currency ?? '[DEVISE]'}
        />
      </ShowcaseBlock>

      <ShowcaseBlock title="PayPalButtonContainer">
        <p className="text-sm text-ink-600">
          Point de montage neutre uniquement — jamais un faux bouton PayPal.
        </p>
        <PayPalButtonContainer id="paypal-button-container-demo" />
      </ShowcaseBlock>

      <ShowcaseBlock title="StatusScreen">
        <p className="mb-4 text-sm text-ink-600">
          Au montage, le focus va sur le titre (tabIndex=-1). Changez la variante avec les
          boutons : icône + texte, jamais la couleur seule.
        </p>
        <StatusScreenDemo />
      </ShowcaseBlock>

      <ShowcaseBlock title="Accordion (FAQ)">
        <Accordion
          items={[
            {
              id: 'faq-1',
              question: '[QUESTION FAQ 1]',
              answer: '[RÉPONSE FAQ 1 — placeholder. Contenu réel à fournir plus tard.]',
            },
            {
              id: 'faq-2',
              question: '[QUESTION FAQ 2]',
              answer: '[RÉPONSE FAQ 2 — placeholder.]',
            },
            {
              id: 'faq-3',
              question: '[QUESTION FAQ 3]',
              answer: '[RÉPONSE FAQ 3 — placeholder.]',
            },
          ]}
        />
      </ShowcaseBlock>
    </div>
  )
}

const statusDemos: Record<
  StatusVariant,
  { title: string; explanation: string; actionLabel: string; actionHref: string }
> = {
  success: {
    title: 'Paiement confirmé',
    explanation: 'Votre commande est enregistrée. Vous recevrez un e-mail de confirmation.',
    actionLabel: 'Retour à l’accueil',
    actionHref: '/',
  },
  pending: {
    title: 'Paiement en cours',
    explanation: 'Nous vérifions encore le paiement. Actualisez cette page dans un instant.',
    actionLabel: 'Actualiser',
    actionHref: '/',
  },
  cancelled: {
    title: 'Paiement annulé',
    explanation: 'Vous avez annulé le paiement. Aucun montant n’a été débité.',
    actionLabel: 'Reprendre la commande',
    actionHref: '/checkout',
  },
  failed: {
    title: 'Paiement refusé',
    explanation: 'Le paiement n’a pas abouti. Vérifiez vos informations ou choisissez un autre moyen.',
    actionLabel: 'Réessayer',
    actionHref: '/checkout',
  },
  error: {
    title: 'Une erreur est survenue',
    explanation: 'Nous n’avons pas pu terminer cette étape. Réessayez ou contactez le support.',
    actionLabel: 'Réessayer',
    actionHref: '/checkout',
  },
  opening: {
    title: 'Ouverture de PayPal…',
    explanation:
      'Terminez votre paiement dans la fenêtre PayPal. Ne fermez pas cette page. ([TOTAL] [DEVISE], taxes [TAXES])',
    actionLabel: 'Annuler',
    actionHref: '/checkout',
  },
}

function StatusScreenDemo() {
  const [variant, setVariant] = useState<StatusVariant>('success')
  const demo = statusDemos[variant]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(statusDemos) as StatusVariant[]).map((key) => (
          <Button
            key={key}
            size="md"
            variant={variant === key ? 'primary' : 'ghost'}
            onClick={() => setVariant(key)}
          >
            {key}
          </Button>
        ))}
      </div>
      <div className="overflow-hidden rounded-lg border border-mist-200 bg-mist-50">
        <StatusScreen
          key={variant}
          variant={variant}
          title={demo.title}
          explanation={demo.explanation}
          actionLabel={demo.actionLabel}
          actionHref={demo.actionHref}
        />
      </div>
    </div>
  )
}
