import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  Ref,
} from 'react'
import {
  buttonClassName,
  type ButtonSize,
  type ButtonVariant,
} from '@/design-system/components/buttonStyles'

export type { ButtonSize, ButtonVariant }

function Spinner({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg
        className="size-4 animate-spin"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
        <path
          className="opacity-90"
          fill="currentColor"
          d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  )
}

type CommonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  loadingLabel?: string
  className?: string
  children?: ReactNode
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined
    ref?: Ref<HTMLButtonElement>
  }

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string
    ref?: Ref<HTMLAnchorElement>
  }

export type ButtonProps = ButtonAsButton | ButtonAsLink

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    loading = false,
    loadingLabel = 'Chargement',
    className,
    children,
    ...rest
  } = props

  const classes = buttonClassName({ variant, size, className })
  const content = (
    <>
      {loading ? <Spinner label={loadingLabel} /> : null}
      <span className={loading ? 'opacity-70' : undefined}>{children}</span>
    </>
  )

  if ('href' in props && props.href !== undefined) {
    const { href, ref, ...anchorRest } = rest as ButtonAsLink
    return (
      <a
        {...anchorRest}
        ref={ref}
        href={href}
        className={classes}
        aria-busy={loading || undefined}
        aria-disabled={loading || undefined}
      >
        {content}
      </a>
    )
  }

  const { ref, type = 'button', disabled, ...buttonRest } = rest as ButtonAsButton
  return (
    <button
      {...buttonRest}
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {content}
    </button>
  )
}
