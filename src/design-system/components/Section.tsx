import type { ReactNode } from 'react'
import { Reveal } from '@/design-system/components/Reveal'
import { cx } from '@/design-system/cx'

type Props = {
  id?: string
  decor?: 'rich' | 'calm'
  background?: 'hero' | 'plain' | 'white' | 'brand'
  decoration?: ReactNode
  children: ReactNode
  className?: string
  /** Fade/slide content in when the section enters the viewport. */
  animate?: boolean
  /** Stagger direct children inside the animated content wrapper. */
  stagger?: boolean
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
  animate = true,
  stagger = false,
}: Props) {
  const content = (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-16">
      {animate ? <Reveal stagger={stagger}>{children}</Reveal> : children}
    </div>
  )

  return (
    <section
      id={id}
      data-decor={decor}
      className={cx('relative overflow-hidden', bg[background], className)}
    >
      {decoration}
      {content}
    </section>
  )
}
