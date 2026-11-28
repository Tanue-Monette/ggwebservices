import type { ReactNode } from 'react'
import { cx } from '@/design-system/cx'

export type BadgeTone = 'neutral' | 'brand' | 'plum' | 'gold'

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-mist-100 text-ink-900',
  brand: 'bg-brand-100 text-brand-800',
  plum: 'bg-plum-100 text-plum-800',
  gold: 'bg-gold-100 text-ink-900',
}

type Props = {
  tone?: BadgeTone
  children: ReactNode
  className?: string
}

export function Badge({ tone = 'neutral', children, className }: Props) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
