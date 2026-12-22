import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Badge } from '@/design-system/components/Badge'
import { Button } from '@/design-system/components/Button'
import { buttonClassName } from '@/design-system/components/buttonStyles'
import { cx } from '@/design-system/cx'

function CheckIcon({ recommended = false }: { recommended?: boolean }) {
  return (
    <svg
      className={cx(
        'mt-0.5 size-5 shrink-0',
        recommended ? 'text-brand-800' : 'text-brand-700',
      )}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.333a1 1 0 0 1-1.432.012L3.29 9.98a1 1 0 1 1 1.42-1.408l3.03 3.056 6.54-6.615a1 1 0 0 1 1.424-.006z"
        clipRule="evenodd"
      />
    </svg>
  )
}

type Props = {
  name: string
  price: string
  period: string
  features: string[]
  ctaLabel: string
  ctaHref: string
  description?: string
  recommended?: boolean
  recommendedLabel?: string
  className?: string
  footer?: ReactNode
}

export function PricingCard({
  name,
  price,
  period,
  features,
  ctaLabel,
  ctaHref,
  description,
  recommended = false,
  recommendedLabel = 'Recommandé',
  className,
  footer,
}: Props) {
  const isInternal = ctaHref.startsWith('/')
  const ctaClass = buttonClassName({
    variant: recommended ? 'accent' : 'primary',
    className: 'w-full',
  })

  return (
    <article
      className={cx(
        'relative flex flex-col gap-6 rounded-card p-6 shadow-sm md:p-8',
        recommended
          ? 'border-2 border-brand-700 bg-linear-to-b from-brand-100 via-brand-200 via-55% to-brand-700 shadow-lg'
          : 'border border-mist-200 bg-white',
        className,
      )}
    >
      {recommended ? (
        <div className="absolute -top-3 left-6">
          <Badge tone="plum">{recommendedLabel}</Badge>
        </div>
      ) : null}

      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-semibold text-ink-900">{name}</h3>
        <p className="flex flex-wrap items-baseline gap-2">
          <span className="text-(length:--text-h2) font-bold leading-tight text-ink-900">
            {price}
          </span>
          <span className={cx('text-sm', recommended ? 'text-ink-900/80' : 'text-ink-600')}>
            {period}
          </span>
        </p>
        {description ? (
          <p
            className={cx(
              'max-w-[60ch] text-sm',
              recommended ? 'text-ink-900/80' : 'text-ink-600',
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      <ul className="flex flex-col gap-3">
        {features.map((feature) => (
          <li key={feature} className="flex gap-3 text-ink-900">
            <CheckIcon recommended={recommended} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-3">
        {isInternal ? (
          <Link to={ctaHref} className={ctaClass}>
            {ctaLabel}
          </Link>
        ) : (
          <Button href={ctaHref} variant={recommended ? 'accent' : 'primary'} className="w-full">
            {ctaLabel}
          </Button>
        )}
        {footer}
      </div>
    </article>
  )
}
