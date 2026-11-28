import { useEffect } from 'react'
import { Link } from 'react-router'
import { site } from '@/config/site'
import { homeCopy, homeWhyCards } from '@/content/home'
import { buttonClassName } from '@/design-system/components/buttonStyles'
import { NewsletterBand } from '@/design-system/components/NewsletterBand'
import { Section } from '@/design-system/components/Section'
import { ServiceCard } from '@/design-system/components/ServiceCard'
import { Blob, ContourLines, DotGrid, PinPulse } from '@/design-system/decor'
import { IconMap, IconStar, IconStorefront } from '@/design-system/icons'
import { setPageMeta } from '@/lib/pageMeta'
import { subscribeNewsletter } from '@/services/newsletter'

const whyIcons = {
  storefront: <IconStorefront className="size-6" />,
  map: <IconMap className="size-6" />,
  star: <IconStar className="size-6" />,
} as const

export function Home() {
  useEffect(() => {
    setPageMeta(`${site.name} — Accueil`, homeCopy.metaDescription)
  }, [])

  return (
    <>
      <Section
        background="hero"
        decor="rich"
        decoration={
          <>
            <Blob
              tone="brand"
              className="hidden size-72 opacity-70 blur-none md:block -top-24 -right-8 lg:size-[28rem]"
            />
            <DotGrid className="bottom-8 right-4 size-32 opacity-40 md:right-16 md:size-48" />
          </>
        }
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-mist-200 bg-white px-4 py-1.5">
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="absolute inline-flex size-full rounded-full bg-brand-300 opacity-75 motion-safe:animate-[pulse-ring_2.4s_ease-out_infinite]" />
                <span className="relative inline-flex size-2.5 rounded-full bg-brand-700" />
              </span>
              <span className="text-sm font-medium text-ink-900">{homeCopy.eyebrow}</span>
            </div>

            <h1 className="text-(length:--text-display) font-bold leading-[1.1] text-balance text-ink-900">
              {homeCopy.title}
            </h1>

            <p className="max-w-[60ch] text-pretty text-base text-ink-600">{homeCopy.lead}</p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/services"
                className={buttonClassName({ variant: 'accent', size: 'lg' })}
              >
                {homeCopy.primaryCta}
              </Link>
              <Link
                to="/contact"
                className={buttonClassName({ variant: 'ghost', size: 'lg' })}
              >
                {homeCopy.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-5">
            <div
              aria-hidden="true"
              className="relative flex aspect-square w-full max-w-md items-center justify-center overflow-hidden rounded-panel border border-mist-200 bg-white p-8 shadow-md"
            >
              <ContourLines className="inset-0 size-full opacity-60" />
              <div className="relative flex flex-col items-center gap-4">
                <PinPulse />
                <p className="rounded-full border border-mist-200 bg-mist-50 px-5 py-2.5 text-sm font-medium text-ink-900">
                  {homeCopy.illustrationCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="pourquoi-nous" background="white" decor="calm">
        <div className="flex flex-col gap-4 max-w-2xl">
          <h2 className="text-(length:--text-h2) font-bold leading-tight text-ink-900">
            {homeCopy.whyTitle}
          </h2>
          <p className="max-w-[60ch] text-pretty text-base text-ink-600">{homeCopy.whyLead}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeWhyCards.map((card) => (
            <ServiceCard
              key={card.id}
              icon={whyIcons[card.icon]}
              title={card.title}
              text={card.text}
              href="/services"
              tone={card.tone}
              className="bg-mist-50 shadow-md"
            />
          ))}
        </div>
      </Section>

      {site.stats.length > 0 || site.skills.length > 0 ? (
        <section className="border-y border-mist-200 bg-mist-100" aria-label={homeCopy.skillsTitle}>
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6 lg:px-16">
            {site.stats.length > 0 ? (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {site.stats.map((stat) => (
                  <li
                    key={stat.label}
                    className="flex items-center justify-between gap-4 rounded-card border border-mist-200 bg-white p-6"
                  >
                    <span className="text-base text-ink-600">{stat.label}</span>
                    <span className="text-(length:--text-h2) font-bold tabular-nums text-brand-700">
                      {stat.value}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            {site.skills.length > 0 ? (
              <div className="flex flex-col gap-4">
                <p className="text-sm font-medium text-ink-600">{homeCopy.skillsTitle}</p>
                <ul className="flex flex-wrap gap-3">
                  {site.skills.map((skill) => (
                    <li
                      key={skill.label}
                      className="inline-flex items-center gap-3 rounded-card border border-mist-200 bg-white px-4 py-2.5"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-md bg-brand-50 text-brand-700">
                        <IconStar className="size-4" />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm font-medium text-ink-900">
                          {skill.label}
                          {skill.verified ? (
                            <span className="ml-2 text-xs font-semibold text-brand-800">
                              Certification
                            </span>
                          ) : null}
                        </span>
                        <span className="text-xs font-medium text-ink-600">{skill.note}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <NewsletterBand
        title={homeCopy.newsletterTitle}
        description={homeCopy.newsletterDescription}
        onSubmit={(email) => subscribeNewsletter({ email })}
      />
    </>
  )
}
