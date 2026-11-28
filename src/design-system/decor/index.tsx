import { cx } from '@/design-system/cx'

type Tone = 'brand' | 'plum' | 'gold'

const toneBg: Record<Tone, string> = {
  brand: 'bg-brand-200',
  plum: 'bg-plum-200',
  gold: 'bg-gold-200',
}

const base = 'decor pointer-events-none select-none absolute'

export function Blob({
  tone = 'brand',
  className = '',
}: {
  tone?: Tone
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        base,
        toneBg[tone],
        'opacity-60 blur-sm motion-safe:animate-[float_8s_ease-in-out_infinite]',
        className,
      )}
      style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
    />
  )
}

export function DotGrid({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx(base, 'opacity-50', className)}
      style={{
        backgroundImage: 'radial-gradient(var(--color-brand-300) 1.5px, transparent 1.5px)',
        backgroundSize: '20px 20px',
      }}
    />
  )
}

export function ContourLines({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 360 160"
      className={cx(base, 'fill-none', className)}
    >
      <path
        d="M0 80 Q60 20 120 70 T240 60 T360 80"
        stroke="var(--color-brand-200)"
        strokeWidth="2"
      />
      <path
        d="M0 110 Q60 50 120 100 T240 90 T360 110"
        stroke="var(--color-brand-200)"
        strokeWidth="2"
      />
      <path
        d="M0 140 Q60 80 120 130 T240 120 T360 140"
        stroke="var(--color-plum-200)"
        strokeWidth="2"
      />
    </svg>
  )
}

export function PinPulse({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx('decor pointer-events-none relative grid place-items-center', className)}
    >
      <span className="absolute size-16 rounded-full bg-brand-200/60 motion-safe:animate-[pulse-ring_2.4s_ease-out_infinite]" />
      <span className="relative grid size-14 place-items-center rounded-full bg-brand-700 text-white shadow-md">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
          {/* CSS keyword "white" — avoids a raw hex outside tokens.css */}
          <circle cx="12" cy="10" r="2.5" fill="white" />
        </svg>
      </span>
    </span>
  )
}

export function WaveDivider({ className = 'text-white' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={cx('decor pointer-events-none block h-10 w-full md:h-16', className)}
    >
      <path
        fill="currentColor"
        d="M0,32 C240,96 480,0 720,32 C960,64 1200,16 1440,48 L1440,100 L0,100 Z"
      />
    </svg>
  )
}
