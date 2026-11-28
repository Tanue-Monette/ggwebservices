import type { ReactNode } from 'react'
import { cx } from '@/design-system/cx'
import type { IconProps } from '@/design-system/icons/types'

type Props = IconProps & {
  children: ReactNode
}

/** Shared 24×24 stroke icon shell. Decorative by default (`aria-hidden`). */
export function IconBase({
  children,
  className,
  title,
  ...rest
}: Props) {
  const labelled = Boolean(title)

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx('shrink-0', className)}
      aria-hidden={labelled ? undefined : true}
      role={labelled ? 'img' : undefined}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  )
}
