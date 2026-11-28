import { cx } from '@/design-system/cx'

type Props = {
  /** Rating value — required; never invent a default. */
  value: number
  max?: number
  className?: string
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg
      className={cx('size-5', filled ? 'text-gold-600' : 'text-mist-200')}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
    </svg>
  )
}

function formatRating(value: number): string {
  return value.toLocaleString('fr-FR', {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 1,
    maximumFractionDigits: 1,
  })
}

export function ReviewStars({ value, max = 5, className }: Props) {
  if (!Number.isFinite(value) || value < 0 || value > max) {
    throw new Error(`ReviewStars: value must be between 0 and ${max}.`)
  }

  const label = `${formatRating(value)} sur ${max}`
  const filledCount = Math.round(value)

  return (
    <p className={cx('inline-flex items-center gap-2', className)}>
      <span className="inline-flex gap-0.5" aria-hidden="true">
        {Array.from({ length: max }, (_, index) => (
          <Star key={index} filled={index < filledCount} />
        ))}
      </span>
      <span className="text-sm font-medium text-ink-900">{label}</span>
    </p>
  )
}
