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
        recommended ? 'text-brand-300' : 'text-brand-700',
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
  const ctaClass = recommended
    ? buttonClassName({
        variant: 'primary',
        className:
          'w-full bg-plum-700 text-white shadow-md hover:bg-plum-600 focus-visible:outline-white',
      })
    : buttonClassName({
        variant: 'primary',
        className: 'w-full',
      })

  return (
    <article
      className={cx(
        'relative flex flex-col gap-6 rounded-card p-6 shadow-sm md:p-8',
        recommended
          ? 'border border-brand-500/40 bg-linear-to-b from-brand-700 via-brand-950 via-45% to-[#021716] text-white shadow-xl'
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
        <h3 className={cx('text-xl font-semibold', recommended ? 'text-white' : 'text-ink-900')}>
          {name}
        </h3>
        <p className="flex flex-wrap items-baseline gap-2">
          <span
            className={cx(
              'text-(length:--text-h2) font-bold leading-tight',
              recommended ? 'text-white' : 'text-ink-900',
            )}
          >
            {price}
          </span>
          <span className={cx('text-sm', recommended ? 'text-brand-100' : 'text-ink-600')}>
            {period}
          </span>
        </p>
        {description ? (
          <p
            className={cx(
              'max-w-[60ch] text-sm',
              recommended ? 'text-brand-100' : 'text-ink-600',
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      <ul
        className={cx(
          'flex flex-col gap-3',
          recommended ? 'border-t border-white/15 pt-5' : undefined,
        )}
      >
        {features.map((feature) => (
          <li
            key={feature}
            className={cx('flex gap-3', recommended ? 'text-white/95' : 'text-ink-900')}
          >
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
          <Button
            href={ctaHref}
            variant="primary"
            className={
              recommended
                ? 'w-full bg-plum-700 text-white shadow-md hover:bg-plum-600 focus-visible:outline-white'
                : 'w-full'
            }
          >
            {ctaLabel}
          </Button>
        )}
        {footer}
      </div>
    </article>
  )
}
