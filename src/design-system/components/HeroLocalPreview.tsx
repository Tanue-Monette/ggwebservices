import { ReviewStars } from '@/design-system/components/ReviewStars'
import { cx } from '@/design-system/cx'
import {
  IconCall,
  IconDirections,
  IconGlobe,
  IconPin,
  IconTrendingUp,
  IconVerified,
} from '@/design-system/icons'

type Props = {
  badge: string
  pinLabel: string
  businessName: string
  businessMeta: string
  openLabel: string
  rating: number
  reviewCountLabel: string
  metricPrefix: string
  metricHighlight: string
  metricAccent: string
  className?: string
}

export function HeroLocalPreview({
  badge,
  pinLabel,
  businessName,
  businessMeta,
  openLabel,
  rating,
  reviewCountLabel,
  metricPrefix,
  metricHighlight,
  metricAccent,
  className,
}: Props) {
  return (
    <div className={cx('relative w-full max-w-lg', className)} aria-hidden="true">
      <div className="absolute -top-10 -right-10 -z-10 size-96 rounded-full bg-brand-100/60 blur-3xl" />

      <div className="rounded-panel bg-white p-4 shadow-lg">
        <div className="relative h-56 overflow-hidden rounded-2xl bg-mist-100">
          <svg
            className="absolute inset-0 size-full opacity-75"
            viewBox="0 0 500 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            focusable="false"
          >
            <rect width="500" height="240" fill="var(--color-mist-100)" />
            <path d="M-20 60 L140 80 L220 20 L380 90 L520 40" stroke="white" strokeLinecap="round" strokeWidth="12" />
            <path d="M80 0 L110 240" stroke="white" strokeLinecap="round" strokeWidth="10" />
            <path d="M260 20 L270 240" stroke="white" strokeLinecap="round" strokeWidth="8" />
            <path d="M400 60 L360 240" stroke="white" strokeLinecap="round" strokeWidth="10" />
            <path d="M0 160 L500 140" stroke="white" strokeLinecap="round" strokeWidth="14" />
            <circle cx="160" cy="120" r="35" fill="var(--color-mist-200)" />
            <rect x="300" y="30" width="70" height="50" rx="12" fill="var(--color-mist-100)" />
          </svg>

          <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
            <span className="relative grid place-items-center">
              <span className="absolute size-12 rounded-full bg-brand-700/20 motion-safe:animate-ping" />
              <span className="absolute size-8 rounded-full bg-brand-700/40" />
              <span className="relative grid size-9 place-items-center rounded-full bg-brand-700 text-white shadow-md">
                <IconPin className="size-5" />
              </span>
            </span>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-ink-900 shadow-md">
              <span className="size-1.5 rounded-full bg-brand-700" />
              {pinLabel}
            </span>
          </div>

          <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 shadow-sm backdrop-blur-md">
            <IconVerified className="size-4 text-brand-700" />
            <span className="text-xs font-semibold text-ink-900">{badge}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-mist-50 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-xl bg-brand-700 text-lg font-bold text-white shadow-sm">
                G
              </div>
              <div>
                <p className="text-base font-bold text-ink-900">{businessName}</p>
                <p className="text-sm text-ink-600">{businessMeta}</p>
              </div>
            </div>
            <span className="rounded-full bg-mist-100 px-2.5 py-1 text-xs font-bold text-brand-700">
              {openLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-lg font-bold text-ink-900">
              {rating.toLocaleString('fr-FR', {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })}
            </span>
            <ReviewStars value={rating} className="[&>span:last-child]:sr-only" />
            <span className="text-sm font-medium text-ink-600">{reviewCountLabel}</span>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { icon: <IconDirections className="size-5" />, label: 'Itinéraire' },
              { icon: <IconCall className="size-5" />, label: 'Appeler' },
              { icon: <IconGlobe className="size-5" />, label: 'Site Web' },
            ].map((action) => (
              <div
                key={action.label}
                className="flex flex-col items-center justify-center rounded-xl bg-white p-2 text-brand-700 shadow-sm"
              >
                {action.icon}
                <span className="mt-0.5 text-xs font-semibold">{action.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 px-2 py-2 text-xs font-medium text-ink-600">
          <span className="inline-flex items-center gap-1.5">
            <IconTrendingUp className="size-4 text-brand-700" />
            <span>
              {metricPrefix} <strong className="text-ink-900">{metricHighlight}</strong>
            </span>
          </span>
          <span className="font-semibold text-plum-700">{metricAccent}</span>
        </div>
      </div>
    </div>
  )
}
