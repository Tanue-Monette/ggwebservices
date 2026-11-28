import { useState, type FormEvent } from 'react'
import { Button } from '@/design-system/components/Button'
import { Field } from '@/design-system/components/Field'
import { cx } from '@/design-system/cx'

type Props = {
  title?: string
  description?: string
  /** Called with the trimmed e-mail. No API call inside the component. */
  onSubmit: (email: string) => void | Promise<void>
  className?: string
}

export function NewsletterBand({
  title = 'Recevez une notification lors du lancement',
  description = 'Restez informé de nos forfaits et services grâce à notre newsletter.',
  onSubmit,
  className,
}: Props) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSuccess(null)
    setError(null)

    const trimmed = email.trim()
    if (!trimmed || !trimmed.includes('@')) {
      setError('Entrez une adresse e-mail valide')
      return
    }

    setLoading(true)
    try {
      await onSubmit(trimmed)
      setSuccess('Merci — nous vous préviendrons bientôt.')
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
      className={cx('bg-brand-900 text-white', className)}
      aria-labelledby="newsletter-band-title"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-16 md:px-6 md:py-24 lg:flex-row lg:items-end lg:justify-between lg:px-16">
        <div className="max-w-[60ch]">
          <h2 id="newsletter-band-title" className="text-(length:--text-h2) font-bold leading-tight">
            {title}
          </h2>
          <p className="mt-3 text-mist-300">{description}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-xl flex-col gap-4 sm:flex-row sm:items-start"
          noValidate
        >
          <Field
            label="Adresse e-mail"
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={error ?? undefined}
            className="min-w-0 flex-1 [&_label]:text-white"
          />
          <Button
            type="submit"
            variant="secondary"
            size="lg"
            loading={loading}
            className="sm:mt-7 shrink-0 focus-visible:outline-white"
          >
            Me notifier
          </Button>
        </form>
      </div>

      {success ? (
        <p role="status" className="mx-auto max-w-7xl px-4 pb-8 text-sm font-medium text-brand-100 md:px-6 lg:px-16">
          {success}
        </p>
      ) : null}
    </section>
  )
}
