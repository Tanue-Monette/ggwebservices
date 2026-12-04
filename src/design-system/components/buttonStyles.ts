import { cx } from '@/design-system/cx'

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost'
export type ButtonSize = 'md' | 'lg' | 'sm'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ' +
  'disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand-700 text-white hover:bg-brand-800',
  accent: 'bg-gold-600 text-ink-900 hover:bg-gold-500',
  secondary: 'bg-plum-700 text-white hover:bg-plum-800',
  ghost: 'border-2 border-brand-700 text-brand-700 hover:bg-brand-50',
}

const sizes: Record<ButtonSize, string> = {
  md: 'min-h-11 px-6 text-sm',
  lg: 'min-h-12 px-8 text-base',
  sm: 'min-h-10 px-4 text-sm',
}

export function buttonClassName({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} = {}): string {
  return cx(base, variants[variant], sizes[size], className)
}
