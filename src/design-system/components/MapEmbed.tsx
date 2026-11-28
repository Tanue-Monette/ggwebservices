import { ContourLines, PinPulse } from '@/design-system/decor'
import { cx } from '@/design-system/cx'

type Props = {
  title: string
  /** Empty string shows the Stitch-style placeholder until a real embed URL is provided. */
  src: string
  fallbackHref: string
  fallbackLabel?: string
  placeholderCaption?: string
  className?: string
}

export function MapEmbed({
  title,
  src,
  fallbackHref,
  fallbackLabel = 'Ouvrir la carte dans un nouvel onglet',
  placeholderCaption,
  className,
}: Props) {
  if (!src.trim()) {
    return (
      <div
        role="img"
        aria-label={title}
        className={cx(
          'relative flex min-h-60 flex-col items-center justify-center gap-3 overflow-hidden rounded-card border border-mist-200 bg-mist-100 p-8',
          className,
        )}
      >
        <ContourLines className="inset-0 size-full opacity-40" />
        <PinPulse />
        {placeholderCaption ? (
          <p className="relative rounded-full border border-mist-200 bg-white px-4 py-1.5 text-sm font-medium text-ink-900">
            {placeholderCaption}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <div className={cx('flex flex-col gap-3', className)}>
      <div className="overflow-hidden rounded-card border border-mist-200 bg-mist-100">
        <iframe
          title={title}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-video h-72 w-full border-0"
        />
      </div>
      <a
        href={fallbackHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center font-semibold text-brand-700 hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
      >
        {fallbackLabel}
      </a>
    </div>
  )
}
