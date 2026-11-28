import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { site } from '@/config/site'
import { Button } from '@/design-system/components/Button'
import { buttonClassName } from '@/design-system/components/buttonStyles'
import {
  IconCheckCircle,
  IconError,
  IconSchedule,
  IconSpinner,
  IconWarning,
} from '@/design-system/icons'
import { cx } from '@/design-system/cx'

export type StatusVariant =
  | 'success'
  | 'pending'
  | 'cancelled'
  | 'failed'
  | 'error'
  | 'opening'

type Props = {
  variant: StatusVariant
  title: string
  explanation: string
  actionLabel: string
  actionHref: string
  supportLabel?: string
  supportHref?: string
  /** Hide the support mailto link (used by the opening / PayPal hand-off state). */
  showSupport?: boolean
  className?: string
}

const variantCopy: Record<
  StatusVariant,
  { iconLabel: string; icon: ReactNode; iconClass: string; actionVariant: 'primary' | 'ghost' }
> = {
  success: {
    iconLabel: 'Succès',
    iconClass: 'bg-brand-100 text-brand-800',
    actionVariant: 'primary',
    icon: <IconCheckCircle className="size-8" />,
  },
  pending: {
    iconLabel: 'En attente',
    iconClass: 'bg-gold-100 text-ink-900',
    actionVariant: 'primary',
    icon: <IconSchedule className="size-8" />,
  },
  cancelled: {
    iconLabel: 'Annulé',
    iconClass: 'bg-mist-100 text-ink-900',
    actionVariant: 'primary',
    icon: <IconError className="size-8" />,
  },
  failed: {
    iconLabel: 'Échec',
    iconClass: 'bg-danger-700/10 text-danger-700',
    actionVariant: 'primary',
    icon: <IconWarning className="size-8" />,
  },
  error: {
    iconLabel: 'Erreur',
    iconClass: 'bg-danger-700/10 text-danger-700',
    actionVariant: 'primary',
    icon: <IconError className="size-8" />,
  },
  opening: {
    iconLabel: 'Ouverture',
    iconClass: 'bg-brand-100 text-brand-800',
    actionVariant: 'ghost',
    icon: <IconSpinner className="size-10 motion-safe:animate-spin" />,
  },
}

/**
 * Status / result screen for checkout outcomes (and the PayPal opening state).
 *
 * Announcement pattern: on mount, focus moves to the title (`h1` with
 * `tabIndex={-1}`). Focusing the heading announces the new page state.
 * Do not also wrap content in `role="status"` / aria-live — that can
 * double-announce with the focus move.
 * Colour is never the only status cue — each variant has a distinct icon
 * plus text title.
 */
export function StatusScreen({
  variant,
  title,
  explanation,
  actionLabel,
  actionHref,
  supportLabel = 'Contacter le support',
  supportHref = `mailto:${site.contact.email}`,
  showSupport,
  className,
}: Props) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const meta = variantCopy[variant]
  const supportVisible = showSupport ?? variant !== 'opening'

  useEffect(() => {
    titleRef.current?.focus()
  }, [variant, title])

  const isInternal = actionHref.startsWith('/')

  return (
    <section
      className={cx(
        'mx-auto flex max-w-lg flex-col items-center gap-6 px-4 py-16 text-center md:py-24',
        className,
      )}
    >
      <div
        className={cx('grid size-16 place-items-center rounded-xl', meta.iconClass)}
        aria-hidden="true"
      >
        {meta.icon}
      </div>
      <p className="sr-only">{meta.iconLabel}</p>

      <div className="flex flex-col gap-3">
        <h1
          ref={titleRef}
          tabIndex={-1}
          className="text-(length:--text-h2) font-bold leading-tight text-ink-900 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
        >
          {title}
        </h1>
        <p className="max-w-[60ch] text-ink-600">{explanation}</p>
      </div>

      <div className="flex w-full flex-col items-stretch gap-3 sm:items-center">
        {isInternal ? (
          <Link
            to={actionHref}
            className={buttonClassName({
              variant: meta.actionVariant,
              size: 'lg',
              className: 'w-full sm:w-auto',
            })}
          >
            {actionLabel}
          </Link>
        ) : (
          <Button
            href={actionHref}
            variant={meta.actionVariant}
            size="lg"
            className="w-full sm:w-auto"
          >
            {actionLabel}
          </Button>
        )}
        {supportVisible ? (
          <a
            href={supportHref}
            className="inline-flex min-h-11 items-center justify-center font-semibold text-brand-700 hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            {supportLabel}
          </a>
        ) : null}
      </div>
    </section>
  )
}
