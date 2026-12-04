import { useEffect } from 'react'
import { Link } from 'react-router'
import { plans } from '@/config/pricing'
import { site } from '@/config/site'
import {
  concreteActions,
  servicesCopy,
  servicesFaq,
  serviceSteps,
} from '@/content/services'
import { Accordion } from '@/design-system/components/Accordion'
import { buttonClassName } from '@/design-system/components/buttonStyles'
import { PricingCard } from '@/design-system/components/PricingCard'
import { Reveal } from '@/design-system/components/Reveal'
import { Section } from '@/design-system/components/Section'
import { Blob } from '@/design-system/decor'
import { IconExplore, IconForum, IconTune } from '@/design-system/icons'
import { setPageMeta } from '@/lib/pageMeta'

const actionIcons = {
  tune: <IconTune className="size-7" />,
  explore: <IconExplore className="size-7" />,
  ads: <IconForum className="size-7" />,
  shield: (
    <svg
      aria-hidden="true"
      className="size-7"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
    >
      <path
        d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.5 12l1.8 1.8 3.7-3.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
} as const

export function Services() {
  useEffect(() => {
    setPageMeta(`${site.name} — Services et tarifs`, servicesCopy.metaDescription)
  }, [])

  return (
    <>
      {/* Hero */}
      <Section
        background="hero"
        decor="rich"
        decoration={
          <Blob
            tone="brand"
            className="hidden size-72 opacity-70 blur-none md:block -top-20 -right-12"
          />
        }
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <p className="text-xs font-bold tracking-widest text-brand-700 uppercase">
            {servicesCopy.eyebrow}
          </p>
          <h1 className="text-(length:--text-h1) font-bold leading-tight text-balance text-ink-900">
            {servicesCopy.titlePrefix}
            <span className="text-brand-700">{servicesCopy.titleHighlight}</span>
            {servicesCopy.titleSuffix}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {servicesCopy.heroPills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 rounded-full border border-mist-200 bg-white px-4 py-1.5 text-sm font-medium text-ink-900 shadow-sm"
              >
                <span className="size-2 rounded-full bg-brand-700" aria-hidden="true" />
                {pill}
              </span>
            ))}
          </div>
          <p className="max-w-[60ch] text-pretty text-base text-ink-600">{servicesCopy.lead}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#licences"
              className={buttonClassName({
                variant: 'primary',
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
          {plans.map((plan) => (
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
              className="shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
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
              <span className="text-brand-700" aria-hidden="true">
                {actionIcons[item.icon]}
              </span>
              <h3 className="text-xl font-semibold text-ink-900">{item.title}</h3>
              <p className="max-w-[60ch] text-sm text-ink-600">{item.text}</p>
            </article>
          ))}
        </Reveal>
      </Section>

      {/* FAQ */}
      <section className="border-t border-mist-200 bg-mist-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12 lg:gap-12 lg:px-16">
          <div className="lg:col-span-4">
            <h2 className="text-(length:--text-h2) font-bold leading-tight text-ink-900">
              {servicesCopy.faqTitle}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion
              items={servicesFaq}
              className="rounded-card border border-mist-200 bg-white px-6"
            />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-900 text-white">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-16 text-center md:px-6 md:py-24 lg:px-16">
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
            <Link
              to="/contact"
              className={buttonClassName({
                variant: 'secondary',
                size: 'lg',
                className: 'shrink-0 focus-visible:outline-white',
              })}
            >
              {servicesCopy.ctaSecondaryLabel}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
