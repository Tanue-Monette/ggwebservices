import { cx } from '@/design-system/cx'

type Props = {
  /** DOM id for the PayPal SDK mount point. */
  id: string
  className?: string
  placeholder?: string
}

/**
 * Neutral mount point for PayPal’s official SDK button.
 * Never draw, imitate, recolour, or recreate a PayPal button or logo here.
 */
export function PayPalButtonContainer({
  id,
  className,
  placeholder = '[Bouton PayPal officiel — rendu par le SDK PayPal]',
}: Props) {
  return (
    <div
      id={id}
      className={cx(
        'flex min-h-12 w-full items-center justify-center rounded-lg border-2 border-dashed border-mist-200 bg-mist-50 px-4 py-3 text-center text-sm text-ink-600',
        className,
      )}
      data-paypal-mount=""
    >
      <p>{placeholder}</p>
    </div>
  )
}
