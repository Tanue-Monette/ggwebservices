import { useId, type InputHTMLAttributes, type Ref } from 'react'
import { cx } from '@/design-system/cx'

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
  error?: string
  ref?: Ref<HTMLInputElement>
}

export function Checkbox({ label, error, className = '', id: idProp, ref, ...props }: Props) {
  const autoId = useId()
  const id = idProp ?? autoId
  const errorId = `${id}-error`

  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="inline-flex min-h-11 cursor-pointer items-start gap-3">
        <input
          {...props}
          id={id}
          ref={ref}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cx(
            'mt-1 size-5 shrink-0 rounded-sm border-2 border-mist-200 text-brand-700',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700',
            error && 'border-danger-700',
          )}
        />
        <span className="text-base text-ink-900">{label}</span>
      </label>
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-danger-700">
          {error}
        </p>
      ) : null}
    </div>
  )
}
