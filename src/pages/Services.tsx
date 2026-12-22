import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router'
import { plans } from '@/config/pricing'
import { site } from '@/config/site'
import {
  concreteActions,
  servicesCopy,
  serviceSteps,
} from '@/content/services'
import { buttonClassName } from '@/design-system/components/buttonStyles'
import { PricingCard } from '@/design-system/components/PricingCard'
import { Reveal } from '@/design-system/components/Reveal'
import { Section } from '@/design-system/components/Section'
import { Blob } from '@/design-system/decor'
import { setPageMeta } from '@/lib/pageMeta'

const heroPillIcons: Record<string, ReactNode> = {
  'Google Business Profile': (
    <img
      src="https://upload.wikimedia.org/wikipedia/fr/a/a4/Google-My-Business_logo.svg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original"
      alt=""
      aria-hidden="true"
      className="size-5 shrink-0 object-contain"
      decoding="async"
    />
  ),
  'Google Maps': (
    <img
      src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Google_Maps_icon_%282015-2020%29.svg/1280px-Google_Maps_icon_%282015-2020%29.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
      alt=""
      aria-hidden="true"
      className="size-5 shrink-0 object-contain"
      decoding="async"
    />
  ),
  'Google Ads': (
    <img
      src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Ads_logo.svg/1920px-Google_Ads_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
      alt=""
      aria-hidden="true"
      className="size-5 shrink-0 object-contain"
      decoding="async"
    />
  ),
  'Fiche Google sécurisée': (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0 text-brand-700"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z" />
    </svg>
  ),
}

const actionMedia = {
  tune: (
    <div className="flex h-28 w-full items-center justify-center rounded-xl border border-mist-200 bg-white p-4">
      <img
        src="https://upload.wikimedia.org/wikipedia/fr/a/a4/Google-My-Business_logo.svg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original"
        alt="Google Business Profile"
        className="h-16 w-auto object-contain"
        loading="lazy"
        decoding="async"
      />
    </div>
  ),
  explore: (
    <div className="flex h-28 w-full items-center justify-center rounded-xl border border-mist-200 bg-white p-4">
      <img
        src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Google_Maps_icon_%282015-2020%29.svg/1280px-Google_Maps_icon_%282015-2020%29.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
        alt="Google Maps"
        className="h-16 w-auto object-contain"
        loading="lazy"
        decoding="async"
      />
    </div>
  ),
  ads: (
    <div className="flex h-28 w-full items-center justify-center rounded-xl border border-mist-200 bg-white p-4">
      <img
        src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Ads_logo.svg/1920px-Google_Ads_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
        alt="Google Ads"
        className="h-16 w-auto object-contain"
        loading="lazy"
        decoding="async"
      />
    </div>
  ),
  shield: (
    <div className="flex h-28 w-full items-center justify-center rounded-xl border border-mist-200 bg-brand-50 p-4 text-brand-700">
      <svg
        aria-hidden="true"
        className="size-12"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z" />
      </svg>
    </div>
  ),
} as const

const orderedPlans = (() => {
  const list = [...plans]
  const recommendedIndex = list.findIndex((plan) => plan.recommended)
  if (recommendedIndex > -1 && recommendedIndex !== 1 && list.length >= 2) {
    const [recommendedPlan] = list.splice(recommendedIndex, 1)
    if (recommendedPlan) {
      list.splice(1, 0, recommendedPlan)
    }
  }
  return list
})()

export function Services() {
  useEffect(() => {
    setPageMeta(`${site.name} — Services et tarifs`, servicesCopy.metaDescription)
  }, [])

  return (
    <>
      {/* Hero */}
      <Section
        background="brand"
        decor="rich"
        decoration={
          <Blob
            tone="brand"
            className="hidden size-80 opacity-25 blur-2xl md:block -top-20 -right-12"
          />
        }
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <p className="rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold tracking-widest text-brand-100 uppercase">
            {servicesCopy.eyebrow}
          </p>
          <h1 className="text-(length:--text-h1) font-bold leading-tight text-balance text-white">
            {servicesCopy.titlePrefix}
            <span className="text-gold-300">{servicesCopy.titleHighlight}</span>
            {servicesCopy.titleSuffix}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {servicesCopy.heroPills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-ink-900 shadow-md"
              >
                {heroPillIcons[pill] ?? (
                  <span className="size-2 rounded-full bg-brand-700" aria-hidden="true" />
                )}
                {pill}
              </span>
            ))}
          </div>
          <p className="max-w-[60ch] text-pretty text-base text-brand-100">{servicesCopy.lead}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#licences"
              className={buttonClassName({
                variant: 'accent',
                size: 'lg',
              })}
            >
              {servicesCopy.heroPrimaryCta}
            </a>
            <Link
              to="/contact"
              className={buttonClassName({
                variant: 'secondary',
                size: 'lg',
                className: 'focus-visible:outline-white',
              })}
            >
              {servicesCopy.heroSecondaryCta}
            </Link>
          </div>
        </div>
      </Section>

      {/* Pricing Licenses */}
      <Section id="licences" background="white" decor="calm" animate={false}>
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center gap-3 text-center">
          <h2 className="text-(length:--text-h2) font-bold leading-tight text-ink-900">
            {servicesCopy.licensesTitle}
          </h2>
          <p className="max-w-[60ch] text-base text-ink-600">{servicesCopy.licensesLead}</p>
        </div>

        <Reveal stagger className="grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
          {orderedPlans.map((plan) => (
            <PricingCard
              key={plan.id}
              name={`${plan.tier} · ${plan.name}`}
              price={`$${plan.price}`}
              period={`${plan.currency} · ${plan.period}`}
              description={plan.description || undefined}
              features={plan.features}
              ctaLabel={plan.ctaLabel}
              ctaHref={plan.ctaHref}
              recommended={plan.recommended}
              className={
                plan.recommended
                  ? 'shadow-lg motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1'
                  : 'shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1'
              }
            />
          ))}
        </Reveal>

        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-mist-200 pt-8 text-sm font-medium text-ink-900">
          {servicesCopy.trustHighlights.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <svg
                aria-hidden="true"
                className="size-4 shrink-0 text-brand-700"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 3 Simple Steps */}
      <section className="border-y border-mist-200 bg-mist-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 md:px-6 md:py-24 lg:px-16">
          <Reveal>
            <h2 className="text-center text-(length:--text-h2) font-bold leading-tight text-ink-900">
              {servicesCopy.stepsTitle}
            </h2>
          </Reveal>
          <Reveal stagger className="grid gap-6 md:grid-cols-3">
            {serviceSteps.map((step) => (
              <article
                key={step.id}
                className="flex flex-col items-center gap-3 rounded-card border border-mist-200 bg-white p-6 text-center shadow-sm motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-brand-900 text-base font-bold text-white">
                  {step.number}
                </span>
                <h3 className="text-xl font-semibold text-ink-900">{step.title}</h3>
                <p className="max-w-[40ch] text-sm text-ink-600">{step.text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Concrete Actions */}
      <Section background="white" decor="calm">
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center gap-3 text-center">
          <h2 className="text-(length:--text-h2) font-bold leading-tight text-ink-900">
            {servicesCopy.includedTitle}
          </h2>
          <p className="max-w-[60ch] text-base text-ink-600">{servicesCopy.includedLead}</p>
        </div>
        <Reveal stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {concreteActions.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-3 rounded-card border border-mist-200 bg-mist-50 p-6 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
            >
              {actionMedia[item.icon]}
              <h3 className="text-xl font-semibold text-ink-900">{item.title}</h3>
              <p className="max-w-[60ch] text-sm text-ink-600">{item.text}</p>
            </article>
          ))}
        </Reveal>
      </Section>

      {/* Rounded CTA Banner */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-16">
          <Reveal className="flex flex-col items-center gap-6 rounded-panel bg-brand-900 px-6 py-14 text-center text-white shadow-lg md:px-12 md:py-20">
            <div className="max-w-[60ch]">
              <h2 className="text-(length:--text-h2) font-bold leading-tight">
                {servicesCopy.ctaTitle}
              </h2>
              <p className="mt-2 text-brand-100">{servicesCopy.ctaLead}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#licences"
                className={buttonClassName({
                  variant: 'accent',
                  size: 'lg',
                  className: 'shrink-0',
                })}
              >
                {servicesCopy.ctaPrimaryLabel}
              </a>
              <a
                href={`mailto:${site.contact.email}`}
                className={buttonClassName({
                  variant: 'secondary',
                  size: 'lg',
                  className: 'shrink-0 focus-visible:outline-white',
                })}
              >
                {servicesCopy.ctaSecondaryLabel}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
