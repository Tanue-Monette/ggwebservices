import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { cx } from '@/design-system/cx'

type Variant = 'up' | 'fade' | 'scale'

type Props = {
  children: ReactNode
  className?: string
  /** Extra delay after the element enters the viewport (ms). */
  delay?: number
  variant?: Variant
  /** Stagger direct children when the block becomes visible. */
  stagger?: boolean
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function Reveal({
  children,
  className,
  delay = 0,
  variant = 'up',
  stagger = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(() => prefersReducedMotion())

  useEffect(() => {
    const el = ref.current
    if (!el || visible) return

    if (prefersReducedMotion()) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div
      ref={ref}
      className={cx(
        'reveal',
        `reveal-${variant}`,
        stagger && 'reveal-stagger',
        visible && 'is-visible',
        className,
      )}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}
