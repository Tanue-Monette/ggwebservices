import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { site } from '@/config/site'
import { contactCopy, contactServiceOptions } from '@/content/contact'
import { Button } from '@/design-system/components/Button'
import { Checkbox } from '@/design-system/components/Checkbox'
import { Field } from '@/design-system/components/Field'
import { MapEmbed } from '@/design-system/components/MapEmbed'
import { Reveal } from '@/design-system/components/Reveal'
import { TextareaField } from '@/design-system/components/TextareaField'
import { IconCall, IconMail, IconPin, IconSchedule } from '@/design-system/icons'
import { cx } from '@/design-system/cx'
import { setPageMeta } from '@/lib/pageMeta'
import { sendContactMessage } from '@/services/contact'

type FormErrors = {
  name?: string
  email?: string
  service?: string
  message?: string
  consent?: string
}

export function Contact() {
  const serviceId = useId()
  const serviceErrorId = `${serviceId}-error`
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const serviceRef = useRef<HTMLSelectElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const consentRef = useRef<HTMLInputElement>(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  useEffect(() => {
    setPageMeta(`${site.name} — Contact`, contactCopy.metaDescription)
  }, [])

  function validate(): FormErrors {
    const next: FormErrors = {}
    if (!name.trim()) next.name = 'Veuillez saisir votre nom complet.'
    if (!email.trim() || !email.includes('@')) next.email = 'Entrez une adresse e-mail valide'
    if (!service) next.service = 'Veuillez sélectionner un service.'
    if (!message.trim()) next.message = 'Veuillez préciser votre demande.'
    if (!consent) next.consent = 'Acceptez les conditions pour continuer'
    return next
  }

  function focusFirstInvalid(next: FormErrors) {
    if (next.name) nameRef.current?.focus()
    else if (next.email) emailRef.current?.focus()
    else if (next.service) serviceRef.current?.focus()
    else if (next.message) messageRef.current?.focus()
    else if (next.consent) consentRef.current?.focus()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSuccess(null)
    setFormError(null)

    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      focusFirstInvalid(next)
      return
    }

    setLoading(true)
    try {
      await sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        service,
        message: message.trim(),
        consent: true,
      })
      setSuccess(contactCopy.successMessage)
      setName('')
      setEmail('')
      setService('')
      setMessage('')
      setConsent(false)
      setErrors({})
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'message' in err && typeof err.message === 'string'
          ? err.message
          : "L'envoi n'est pas disponible pour le moment"
      setFormError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section data-decor="calm" className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-16">
      <Reveal className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-(length:--text-h1) font-bold leading-tight text-ink-900">
          {contactCopy.title}
        </h1>
        <p className="max-w-[60ch] text-pretty text-base text-ink-600">{contactCopy.lead}</p>
      </Reveal>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
        <Reveal
          delay={80}
          className="lg:col-span-7"
        >
        <form
          noValidate
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 rounded-panel border border-mist-200 bg-white p-6 shadow-md md:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              ref={nameRef}
              label="Nom et prénom"
              name="name"
              autoComplete="name"
              required
              placeholder="Ex. Camille Martin"
              value={name}
              onChange={(event) => setName(event.target.value)}
              error={errors.name}
            />
            <Field
              ref={emailRef}
              label="Adresse e-mail"
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              required
              placeholder={site.contact.email}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={errors.email}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={serviceId} className="text-sm font-semibold text-ink-900">
              Service souhaité
            </label>
            <select
              ref={serviceRef}
              id={serviceId}
              name="service"
              required
              value={service}
              onChange={(event) => setService(event.target.value)}
              aria-invalid={errors.service ? true : undefined}
              aria-describedby={errors.service ? serviceErrorId : undefined}
              className={cx(
                'min-h-12 rounded-full border-2 bg-white px-5 text-base text-ink-900',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700',
                errors.service ? 'border-danger-700' : 'border-mist-200',
              )}
            >
              <option value="">Sélectionnez un service</option>
              {contactServiceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.service ? (
              <p id={serviceErrorId} role="alert" className="text-sm font-medium text-danger-700">
                {errors.service}
              </p>
            ) : null}
          </div>

          <TextareaField
            ref={messageRef}
            label="Votre message"
            name="message"
            required
            placeholder="Précisez votre activité et votre demande…"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            error={errors.message}
          />

          <Checkbox
            ref={consentRef}
            name="consent"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            label="J'accepte que mes informations soient utilisées pour me recontacter."
            error={errors.consent}
          />

          {formError ? (
            <p role="alert" className="text-sm font-medium text-danger-700">
              {formError}
            </p>
          ) : null}
          {success ? (
            <p role="status" className="text-sm font-medium text-success-700">
              {success}
            </p>
          ) : null}

          <Button type="submit" variant="accent" size="lg" loading={loading} className="self-start">
            {contactCopy.submitLabel}
          </Button>
        </form>
        </Reveal>

        <Reveal delay={160} className="flex flex-col gap-6 lg:col-span-5">
          <section className="flex flex-col gap-4 rounded-card border border-mist-200 bg-white p-6 md:p-8">
            <h2 className="text-xl font-semibold text-ink-900">{contactCopy.detailsTitle}</h2>
            <ul className="flex flex-col gap-3 text-sm text-ink-600">
              <li className="flex items-center gap-2.5">
                <IconMail className="size-5 text-brand-700" />
                <a
                  href={`mailto:${site.contact.email}`}
                  className="min-h-11 inline-flex items-center hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                >
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <IconCall className="size-5 text-brand-700" />
                <a
                  href={`tel:${site.contact.phone}`}
                  className="min-h-11 inline-flex items-center hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                >
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 py-2">
                <IconPin className="mt-0.5 size-5 text-brand-700" />
                <span>{site.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5 py-2">
                <IconSchedule className="mt-0.5 size-5 text-brand-700" />
                <span>{site.contact.hours}</span>
              </li>
            </ul>
          </section>

          <MapEmbed
            title={contactCopy.mapTitle}
            src={site.mapEmbedSrc}
            fallbackHref={site.mapFallbackHref}
            placeholderCaption={`Google Maps — ${site.contact.address}`}
          />
        </Reveal>
      </div>
    </section>
  )
}
