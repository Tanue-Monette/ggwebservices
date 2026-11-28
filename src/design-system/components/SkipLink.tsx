import { cx } from '@/design-system/cx'

type Props = {
  href?: string
  children?: string
  className?: string
}

export function SkipLink({
  href = '#contenu-principal',
  children = 'Aller au contenu',
  className,
}: Props) {
  return (
    <a
      href={href}
      className={cx(
        'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50',
        'focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-ink-900',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700',
        className,
      )}
    >
      {children}
    </a>
  )
}
