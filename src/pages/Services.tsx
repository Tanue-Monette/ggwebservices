import { useEffect } from 'react'
import { Link } from 'react-router'
import { plans } from '@/config/pricing'
import { site } from '@/config/site'
import { includedItems, servicesCopy, servicesFaq } from '@/content/services'
import { Accordion } from '@/design-system/components/Accordion'
import { buttonClassName } from '@/design-system/components/buttonStyles'
import { PricingCard } from '@/design-system/components/PricingCard'
import { Reveal } from '@/design-system/components/Reveal'
import { Section } from '@/design-system/components/Section'
import { Blob } from '@/design-system/decor'
import { IconExplore, IconForum, IconTune } from '@/design-system/icons'
import { setPageMeta } from '@/lib/pageMeta'

const includedIcons = {
  tune: <IconTune className="size-7" />,
  explore: <IconExplore className="size-7" />,
  forum: <IconForum className="size-7" />,
} as const

export function Services() {
  useEffect(() => {
    setPageMeta(`${site.name} — Services et tarifs`, servicesCopy.metaDescription)
  }, [])

  return (
    <>
      <Section
        background="hero"
        decor="rich"
        decoration={<Blob tone="brand" className="hidden size-72 opacity-70 blur-none md:block -top-20 -right-12" />}
      >
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="text-sm font-medium text-brand-700">{servicesCopy.eyebrow}</p>
          <h1 className="text-(length:--text-h1) font-bold leading-tight text-balance text-ink-900">
            {servicesCopy.title}
          </h1>
          <p className="max-w-[60ch] text-pretty text-base text-ink-600">{servicesCopy.lead}</p>
        </div>
      </Section>

      <Section background="white" decor="calm" animate={false}>
        <Reveal stagger className="grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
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
              className="shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
            />
          ))}
        </Reveal>
      </Section>

      <section className="border-y border-mist-200 bg-mist-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 md:px-6 md:py-24 lg:px-16">
          <Reveal>
            <h2 className="text-(length:--text-h2) font-bold leading-tight text-ink-900">
              {servicesCopy.includedTitle}
            </h2>
          </Reveal>
          <Reveal stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {includedItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-3 rounded-card border border-mist-200 bg-white p-6 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
              >
                <span className="text-brand-700" aria-hidden="true">
                  {includedIcons[item.icon]}
                </span>
                <h3 className="text-xl font-semibold text-ink-900">{item.title}</h3>
                <p className="max-w-[60ch] text-sm text-ink-600">{item.text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <Section background="white" decor="calm">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-(length:--text-h2) font-bold leading-tight text-ink-900">
              {servicesCopy.faqTitle}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={servicesFaq} className="rounded-card border border-mist-200 bg-mist-50 px-6" />
          </div>
        </div>
      </Section>

      <section className="bg-brand-900 text-white">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-16 md:px-6 md:py-24 lg:flex-row lg:items-center lg:justify-between lg:px-16">
          <div className="max-w-[60ch]">
            <h2 className="text-(length:--text-h2) font-bold leading-tight">
              {servicesCopy.ctaTitle}
            </h2>
            <p className="mt-2 text-brand-100">{servicesCopy.ctaLead}</p>
          </div>
          <Link
            to="/contact"
            className={buttonClassName({
              variant: 'secondary',
              size: 'lg',
              className: 'shrink-0 focus-visible:outline-white',
            })}
          >
            {servicesCopy.ctaLabel}
          </Link>
        </Reveal>
      </section>
    </>
  )
}
