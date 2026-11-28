import type { ReactNode } from 'react'
import { cx } from '@/design-system/cx'

type Props = {
  id?: string
  decor?: 'rich' | 'calm'
  background?: 'hero' | 'plain' | 'white' | 'brand'
  decoration?: ReactNode
  children: ReactNode
  className?: string
}

const bg = {
  hero: 'bg-(image:--gradient-hero)',
  plain: 'bg-mist-50',
  white: 'bg-white',
  brand: 'bg-(image:--gradient-brand) text-white',
} as const

export function Section({
  id,
  decor = 'rich',
  background = 'plain',
  decoration,
  children,
  className,
}: Props) {
  return (
    <section
      id={id}
      data-decor={decor}
      className={cx('relative overflow-hidden', bg[background], className)}
    >
      {decoration}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-16">
        {children}
      </div>
    </section>
  )
}
