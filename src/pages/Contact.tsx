import { useEffect } from 'react'
import { site } from '@/config/site'
import { contactCopy } from '@/content/contact'
import { buttonClassName } from '@/design-system/components/buttonStyles'
import { OpenStreetMap } from '@/design-system/components/OpenStreetMap'
import { Reveal } from '@/design-system/components/Reveal'
import { Section } from '@/design-system/components/Section'
import { Blob } from '@/design-system/decor'
import { IconCall, IconMail, IconPin, IconSchedule } from '@/design-system/icons'
import { setPageMeta } from '@/lib/pageMeta'

function isPlaceholder(value: string): boolean {
  const trimmed = value.trim()
  return trimmed.length === 0 || (trimmed.startsWith('[') && trimmed.endsWith(']'))
}

export function Contact() {
  useEffect(() => {
    setPageMeta(`${site.name} — Contact`, contactCopy.metaDescription)
  }, [])

  const phoneValue = site.contact.phone
  const emailValue = site.contact.email
  const addressValue = site.contact.address
  const hoursValue = isPlaceholder(site.contact.hours)
    ? 'Équipe disponible 24 h/24'
    : site.contact.hours

  const telHref = `tel:${phoneValue.replace(/[^+\d]/g, '') || phoneValue}`
  const mailtoHref = `mailto:${emailValue}`
  const mapsHref = isPlaceholder(addressValue)
    ? site.mapFallbackHref
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressValue)}`

  return (
    <>
      {/* Small Hero Header */}
      <Section
        background="hero"
        decor="rich"
        decoration={
          <Blob
            tone="brand"
            className="hidden size-64 opacity-70 blur-none md:block -top-20 -right-12"
          />
        }
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <p className="text-xs font-bold tracking-widest text-brand-700 uppercase">
            {contactCopy.eyebrow}
          </p>
          <h1 className="text-(length:--text-h1) font-bold leading-tight text-balance text-ink-900">
            {contactCopy.titlePrefix}
            <span className="text-brand-700">{contactCopy.titleHighlight}</span>
          </h1>
          <p className="max-w-[60ch] text-pretty text-base text-ink-600">{contactCopy.lead}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={telHref}
              className={buttonClassName({
                variant: 'primary',
                size: 'lg',
              })}
            >
              {contactCopy.callCtaLabel}
            </a>
            <a
              href={mailtoHref}
              className={buttonClassName({
                variant: 'secondary',
                size: 'lg',
              })}
            >
              {contactCopy.emailCtaLabel}
            </a>
          </div>
        </div>
      </Section>

      {/* Contact Info Cards + OpenStreetMap */}
      <Section background="white" decor="calm">
        <Reveal stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={telHref}
            className="group flex flex-col items-center gap-3 rounded-card border border-mist-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-brand-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
              <IconCall className="size-6" />
            </span>
            <h2 className="text-base font-semibold text-ink-900">{contactCopy.phoneLabel}</h2>
            <p className="text-sm font-medium text-ink-600 group-hover:text-brand-700">
              {phoneValue}
            </p>
          </a>

          <a
            href={mailtoHref}
            className="group flex flex-col items-center gap-3 rounded-card border border-mist-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-brand-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
              <IconMail className="size-6" />
            </span>
            <h2 className="text-base font-semibold text-ink-900">{contactCopy.emailLabel}</h2>
            <p className="text-sm font-medium break-all text-ink-600 group-hover:text-brand-700">
              {emailValue}
            </p>
          </a>

          <a
            href={mapsHref}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-center gap-3 rounded-card border border-mist-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-brand-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
              <IconPin className="size-6" />
            </span>
            <h2 className="text-base font-semibold text-ink-900">{contactCopy.addressLabel}</h2>
            <p className="text-sm font-medium text-ink-600 group-hover:text-brand-700">
              {addressValue}
            </p>
          </a>

          <div className="flex flex-col items-center gap-3 rounded-card border border-mist-200 bg-white p-6 text-center shadow-sm">
            <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <IconSchedule className="size-6" />
            </span>
            <h2 className="text-base font-semibold text-ink-900">{contactCopy.hoursLabel}</h2>
            <p className="text-sm font-medium text-ink-600">{hoursValue}</p>
          </div>
        </Reveal>

        {/* OpenStreetMap with ggwebservice Logo Pin */}
        <Reveal delay={120} className="mt-10">
          <div className="relative overflow-hidden rounded-card border border-mist-200 bg-mist-100 shadow-md">
            <OpenStreetMap
              lat={site.mapLocation.lat}
              lng={site.mapLocation.lng}
              zoom={site.mapLocation.zoom}
              title={contactCopy.mapTitle}
              popupTitle={site.name}
              popupSubtitle={addressValue}
            />

            {/* Floating ggwebservice Location Card */}
            <div className="z-400 flex flex-col gap-3 border border-mist-200 bg-white/95 p-4 shadow-lg backdrop-blur-sm md:absolute md:top-4 md:right-4 md:max-w-xs md:rounded-card">
              <div className="flex items-center gap-3">
                <img
                  src="/apple-touch-icon.png"
                  alt={`${site.name} logo`}
                  className="size-10 shrink-0 rounded-lg border border-mist-200 bg-white object-contain p-1"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-ink-900">{site.name}</p>
                  <p className="truncate text-xs text-ink-600">{addressValue}</p>
                </div>
              </div>
              <a
                href={mapsHref}
                target="_blank"
                rel="noreferrer"
                className={buttonClassName({
                  variant: 'primary',
                  size: 'sm',
                  className: 'w-full',
                })}
              >
                {contactCopy.openMapsLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
