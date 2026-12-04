import { useState, type FormEvent } from 'react'
import { Button } from '@/design-system/components/Button'
import { Reveal } from '@/design-system/components/Reveal'
import { cx } from '@/design-system/cx'
import { IconCampaign, IconCheckCircle, IconNotifications } from '@/design-system/icons'

type Props = {
  title?: string
  description?: string
  submitLabel?: string
  successMessage?: string
  privacyNote?: string
  /** Called with the trimmed e-mail. No API call inside the component. */
  onSubmit: (email: string) => void | Promise<void>
  className?: string
}

export function NewsletterBand({
  title = 'Recevez une notification lors du lancement',
  description = 'Restez informé de nos forfaits et services grâce à notre newsletter.',
  submitLabel = 'Me notifier',
  successMessage = 'Merci ! Vous serez le premier informé du déploiement officiel de nos offres.',
  privacyNote = 'Zéro spam. Désinscription à tout moment en un clic.',
  onSubmit,
  className,
}: Props) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSuccess(false)
    setError(null)

    const trimmed = email.trim()
    if (!trimmed || !trimmed.includes('@')) {
      setError('Entrez une adresse e-mail valide')
      return
    }

    setLoading(true)
    try {
      await onSubmit(trimmed)
      setSuccess(true)
      setEmail('')
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err && typeof err.message === 'string'
          ? err.message
          : "L'envoi n'est pas disponible pour le moment"
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      className={cx('bg-mist-50', className)}
      aria-labelledby="newsletter-band-title"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-16">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 px-6 py-12 text-center text-white shadow-lg md:px-10 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-20 size-80 rounded-full bg-brand-700/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-10 size-60 rounded-full bg-plum-400/10 blur-xl"
            />

            <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-4">
              <div className="grid size-12 place-items-center rounded-full bg-brand-700/40 text-brand-100">
                <IconCampaign className="size-6" />
              </div>

              <h2
                id="newsletter-band-title"
                className="text-(length:--text-h2) font-bold leading-tight tracking-tight"
              >
                {title}
              </h2>
              <p className="max-w-lg text-base text-mist-300">{description}</p>

              <form
                onSubmit={handleSubmit}
                className="flex w-full max-w-md flex-col items-stretch gap-2 pt-2 sm:flex-row sm:items-start"
                noValidate
              >
                <div className="min-w-0 flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Adresse e-mail professionnelle
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={email}
                    placeholder="votre-email@entreprise.fr"
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? 'newsletter-email-error' : undefined}
                    className={cx(
                      'h-12 w-full rounded-full border-2 bg-white px-6 text-base text-ink-900 placeholder:text-ink-600',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300',
                      error ? 'border-danger-700' : 'border-transparent',
                    )}
                  />
                  {error ? (
                    <p
                      id="newsletter-email-error"
                      role="alert"
                      className="mt-2 text-left text-sm font-medium text-gold-300"
                    >
                      {error}
                    </p>
                  ) : null}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={loading}
                  className="h-12 shrink-0 focus-visible:outline-white"
                >
                  <span>{submitLabel}</span>
                  <IconNotifications className="size-4" />
                </Button>
              </form>

              {success ? (
                <p
                  role="status"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-200"
                >
                  <IconCheckCircle className="size-4" />
                  <span>{successMessage}</span>
                </p>
              ) : null}

              <p className="text-xs font-medium text-mist-300/80">{privacyNote}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
