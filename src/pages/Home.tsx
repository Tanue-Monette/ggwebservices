import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { site } from '@/config/site'
import { homeCopy, homeWhyCards } from '@/content/home'
import { concreteActions, servicesCopy, servicesFaq } from '@/content/services'
import { Accordion } from '@/design-system/components/Accordion'
import { buttonClassName } from '@/design-system/components/buttonStyles'
import { HeroLocalPreview } from '@/design-system/components/HeroLocalPreview'
import { Reveal } from '@/design-system/components/Reveal'
import { Section } from '@/design-system/components/Section'
import { ServiceCard } from '@/design-system/components/ServiceCard'
import { IconArrowForward, IconForum, IconStar } from '@/design-system/icons'
import { setPageMeta } from '@/lib/pageMeta'

const HERO_BACKGROUND_IMAGE =
  'https://png.pngtree.com/thumb_back/fw800/background/20260712/pngtree-modern-office-workspace-with-data-analysis-screens-image_22029353.webp'

const skillImages: Record<string, string> = {
  SEO: 'https://cdn-icons-png.flaticon.com/512/10145/10145789.png',
  'Meta Pro':
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg/3840px-Meta_Platforms_Inc._logo_%28cropped%29.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail',
  CSS3:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/CSS3_logo.svg/1280px-CSS3_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail',
  HTML5:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/1280px-HTML5_logo_and_wordmark.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail',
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
      <svg aria-hidden="true" className="size-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z" />
      </svg>
    </div>
  ),
} as const

const whyIcons = {
  storefront: (
    <img
      src="https://upload.wikimedia.org/wikipedia/fr/a/a4/Google-My-Business_logo.svg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original"
      alt="Google Business Profile"
      className="size-9 object-contain"
      loading="lazy"
      decoding="async"
    />
  ),
  map: (
    <img
      src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Google_Maps_icon_%282015-2020%29.svg/1280px-Google_Maps_icon_%282015-2020%29.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
      alt="Google Maps"
      className="size-9 object-contain"
      loading="lazy"
      decoding="async"
    />
  ),
  star: (
    <img
      src="https://embedsocial.com/wp-content/uploads/2023/08/google-5-star-rating.jpg"
      alt="Avis Google 5 étoiles"
      className="size-10 rounded-lg object-cover"
      loading="lazy"
      decoding="async"
    />
  ),
} as const


function AnimatedStatValue({ value }: { value: string }) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const match = /^([^0-9.]*)(\d+(?:\.\d+)?)(.*)$/.exec(value.trim())
    if (!match) {
      setDisplay(value)
      return
    }

    const prefix = match[1] ?? ''
    const numericRaw = match[2] ?? '0'
    const suffix = match[3] ?? ''
    const target = Number.parseFloat(numericRaw)
    const decimals = numericRaw.includes('.') ? (numericRaw.split('.')[1]?.length ?? 0) : 0

    if (!Number.isFinite(target)) {
      setDisplay(value)
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value)
      return
    }

    const element = containerRef.current
    if (!element) return

    let frameId = 0
    let hasAnimated = false

    const observer = new IntersectionObserver(
      (entries) => {
        if (hasAnimated || !entries.some((entry) => entry.isIntersecting)) return
        hasAnimated = true
        observer.disconnect()

        const duration = 1200
        const start = performance.now()

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - progress, 3)
          const current = target * eased
          const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString()
          setDisplay(`${prefix}${formatted}${suffix}`)
          if (progress < 1) {
            frameId = requestAnimationFrame(tick)
          } else {
            setDisplay(value)
          }
        }

        frameId = requestAnimationFrame(tick)
      },
      { threshold: 0.2 },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [value])

  return (
    <span
      ref={containerRef}
      className="text-4xl font-bold tracking-tight tabular-nums text-brand-700"
    >
      {display}
    </span>
  )
}

function TrustStars() {
  return (
    <span className="inline-flex text-gold-600" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <svg
          key={index}
          className="size-[18px]"
          viewBox="0 0 20 20"
          fill="currentColor"
          focusable="false"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  )
}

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
            <img
              src={HERO_BACKGROUND_IMAGE}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full object-cover opacity-30 select-none"
              decoding="async"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-ink-900/20"
            />
            <div
              aria-hidden="true"
              className="decor pointer-events-none absolute inset-0 select-none opacity-30"
            >
              <svg
                className="size-full"
                viewBox="0 0 1440 820"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                focusable="false"
                preserveAspectRatio="xMidYMid slice"
              >
                <path
                  d="M-80 120C180 90 320 280 620 240C920 200 1140 70 1480 180"
                  stroke="var(--color-brand-700)"
                  strokeDasharray="6 6"
                  strokeWidth="1.2"
                  opacity="0.35"
                />
                <path
                  d="M-40 260C220 230 460 410 760 360C1060 310 1200 180 1520 310"
                  stroke="var(--color-brand-700)"
                  strokeWidth="1"
                  opacity="0.25"
                />
                <path
                  d="M-100 440C160 400 380 580 700 520C1020 460 1280 340 1560 480"
                  stroke="var(--color-brand-700)"
                  strokeWidth="1.2"
                  opacity="0.2"
                />
              </svg>
            </div>
            <div
              aria-hidden="true"
              className="decor pointer-events-none absolute top-8 left-[12%] size-64 rounded-full bg-brand-700/5 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="decor pointer-events-none absolute top-24 right-[8%] size-80 rounded-full bg-plum-700/5 blur-3xl"
            />
          </>
        }
        className="pb-8 md:pb-12"
        animate={false}
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="flex flex-col items-start gap-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-mist-100 px-4 py-1.5 text-brand-700 shadow-sm">
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="absolute inline-flex size-full rounded-full bg-brand-700 opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2.5 rounded-full bg-brand-700" />
              </span>
              <span className="text-xs font-semibold tracking-wider uppercase">
                {homeCopy.eyebrow}
              </span>
            </div>

            <h1 className="max-w-xl text-(length:--text-display) font-bold leading-[1.1] tracking-tight text-balance text-ink-900">
              {homeCopy.title}
            </h1>

            <p className="max-w-[58ch] text-pretty text-lg leading-relaxed font-medium text-black">
              {homeCopy.lead}
            </p>

            <div className="flex w-full flex-col items-stretch gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/services"
                className={buttonClassName({
                  variant: 'accent',
                  size: 'lg',
                  className:
                    'bg-gold-400 shadow-[0_12px_24px_-6px_rgba(202,138,4,0.35)] hover:bg-gold-500 hover:-translate-y-0.5',
                })}
              >
                <span>{homeCopy.primaryCta}</span>
                <IconArrowForward className="size-5" />
              </Link>
              <Link
                to="/contact"
                className={buttonClassName({
                  variant: 'ghost',
                  size: 'lg',
                  className:
                    'border-0 bg-mist-100 text-brand-700 shadow-sm hover:bg-mist-200',
                })}
              >
                <IconForum className="size-5" />
                <span>{homeCopy.secondaryCta}</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-sm font-medium text-black">
              <TrustStars />
              <span className="font-semibold text-ink-900">{homeCopy.trustPrimary}</span>
              <span className="inline-block size-1.5 rounded-full bg-mist-300" aria-hidden="true" />
              <span>{homeCopy.trustSecondary}</span>
            </div>
          </Reveal>

          <Reveal
            delay={140}
            variant="scale"
            className="relative flex flex-col items-center justify-center lg:col-span-6"
          >
            <div className="relative flex w-full max-w-lg items-center justify-center">
              {/* Floating Google Service Badges around HeroLocalPreview */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 left-0 z-20 hidden items-center gap-2 rounded-2xl border border-mist-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm sm:flex"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/fr/a/a4/Google-My-Business_logo.svg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original"
                  alt=""
                  className="size-7 object-contain"
                  decoding="async"
                />
                <span className="text-xs font-semibold text-ink-900">Google Business</span>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 -right-2 z-20 hidden items-center gap-2 rounded-2xl border border-mist-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm sm:flex"
              >
                <img
                  src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Google_Maps_icon_%282015-2020%29.svg/1280px-Google_Maps_icon_%282015-2020%29.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
                  alt=""
                  className="size-7 object-contain"
                  decoding="async"
                />
                <span className="text-xs font-semibold text-ink-900">Google Maps</span>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-12 -left-2 z-20 hidden items-center gap-2 rounded-2xl border border-mist-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm sm:flex"
              >
                <img
                  src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Ads_logo.svg/1920px-Google_Ads_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
                  alt=""
                  className="size-7 object-contain"
                  decoding="async"
                />
                <span className="text-xs font-semibold text-ink-900">Google Ads</span>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 right-2 z-20 hidden items-center gap-2 rounded-2xl border border-mist-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm sm:flex"
              >
                <img
                  src="https://embedsocial.com/wp-content/uploads/2023/08/google-5-star-rating.jpg"
                  alt=""
                  className="h-7 w-11 rounded object-cover"
                  decoding="async"
                />
                <span className="text-xs font-semibold text-ink-900">Avis Google</span>
              </div>

              <HeroLocalPreview
                badge={homeCopy.previewBadge}
                pinLabel={homeCopy.previewPinLabel}
                businessName={homeCopy.previewBusinessName}
                businessMeta={homeCopy.previewBusinessMeta}
                openLabel={homeCopy.previewOpenLabel}
                rating={homeCopy.previewRating}
                reviewCountLabel={homeCopy.previewReviewCountLabel}
                metricPrefix={homeCopy.previewMetricPrefix}
                metricHighlight={homeCopy.previewMetricHighlight}
                metricAccent={homeCopy.previewMetricAccent}
                className="motion-safe:animate-[float_8s_ease-in-out_infinite]"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {site.stats.length > 0 ? (
        <section className="border-y border-mist-200 bg-mist-100" aria-label="Notre impact en chiffres">
          <Reveal className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 md:px-6 lg:px-16">
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-bold tracking-widest text-brand-700 uppercase">
                Résultats prouvés
              </p>
              <h2 className="text-(length:--text-h2) font-bold leading-tight text-ink-900">
                Notre impact en chiffres
              </h2>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {site.stats.map((stat) => (
                <li
                  key={stat.label}
                  className="flex flex-col justify-between gap-2 rounded-card border border-mist-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-700 hover:shadow-md"
                >
                  <AnimatedStatValue value={stat.value} />
                  <span className="text-sm font-medium text-ink-600">{stat.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      ) : null}

      <Section id="pourquoi-nous" background="white" decor="calm" animate={false}>
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <h2 className="text-(length:--text-h2) font-bold leading-tight text-ink-900">
            {homeCopy.whyTitle}
          </h2>
          <p className="max-w-[60ch] text-pretty text-base text-ink-600">{homeCopy.whyLead}</p>
        </Reveal>

        <Reveal stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeWhyCards.map((card) => (
            <ServiceCard
              key={card.id}
              icon={whyIcons[card.icon]}
              title={card.title}
              text={card.text}
              href="/services"
              tone={card.tone}
              className="bg-mist-50 shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
            />
          ))}
        </Reveal>
      </Section>

      <Section background="plain" decor="calm">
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
              className="flex flex-col gap-3 rounded-card border border-mist-200 bg-white p-6 shadow-sm motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
            >
              {actionMedia[item.icon]}
              <h3 className="text-xl font-semibold text-ink-900">{item.title}</h3>
              <p className="max-w-[60ch] text-sm text-ink-600">{item.text}</p>
            </article>
          ))}
        </Reveal>
      </Section>

      {site.skills.length > 0 ? (
        <section className="border-y border-mist-200 bg-mist-100" aria-label={homeCopy.skillsTitle}>
          <Reveal className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 md:px-6 lg:px-16">
            {site.skills.length > 0 ? (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1.5">
                  <p className="text-xs font-bold tracking-widest text-brand-700 uppercase">
                    Savoir-faire
                  </p>
                  <h2 className="text-(length:--text-h2) font-bold leading-tight text-ink-900">
                    {homeCopy.skillsTitle}
                  </h2>
                </div>

                <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {site.skills.map((skill) => {
                    const imageSrc = skillImages[skill.label]
                    return (
                      <article
                        key={skill.label}
                        className="group flex items-center gap-4 rounded-card border border-mist-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-700 hover:shadow-md"
                      >
                        <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-mist-200 bg-mist-50 p-2.5">
                          {imageSrc ? (
                            <img
                              src={imageSrc}
                              alt={skill.label}
                              className="size-full object-contain"
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <IconStar className="size-6 text-brand-700" />
                          )}
                        </div>
                        <div className="flex min-w-0 flex-col gap-0.5">
                          <h3 className="text-base font-bold text-ink-900">
                            {skill.label}
                            {skill.verified ? (
                              <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-800">
                                Certification
                              </span>
                            ) : null}
                          </h3>
                          <p className="text-sm text-ink-600">{skill.note}</p>
                        </div>
                      </article>
                    )
                  })}
                </Reveal>
              </div>
            ) : null}
          </Reveal>
        </section>
      ) : null}

      {/* FAQ */}
      <section className="border-b border-mist-200 bg-mist-50">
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
              <Link
                to="/services"
                className={buttonClassName({
                  variant: 'accent',
                  size: 'lg',
                  className: 'shrink-0',
                })}
              >
                {servicesCopy.ctaPrimaryLabel}
              </Link>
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
