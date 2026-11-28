import { cx } from '@/design-system/cx'

export type StepperStep = {
  id: string
  label: string
}

type Props = {
  steps: StepperStep[]
  /** Zero-based index of the current step. */
  currentIndex: number
  className?: string
  'aria-label'?: string
}

export function Stepper({
  steps,
  currentIndex,
  className,
  'aria-label': ariaLabel = 'Étapes du paiement',
}: Props) {
  return (
    <nav aria-label={ariaLabel} className={cx('w-full', className)}>
      <ol className="flex flex-col gap-4 md:flex-row md:items-center md:gap-0">
        {steps.map((step, index) => {
          const isCurrent = index === currentIndex
          const isComplete = index < currentIndex
          const isLast = index === steps.length - 1

          return (
            <li
              key={step.id}
              className={cx('flex min-w-0 items-center gap-3', !isLast && 'md:flex-1')}
              aria-current={isCurrent ? 'step' : undefined}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className={cx(
                    'grid size-11 shrink-0 place-items-center rounded-full text-sm font-semibold',
                    isCurrent && 'bg-brand-700 text-white',
                    isComplete && 'bg-brand-100 text-brand-800',
                    !isCurrent && !isComplete && 'bg-mist-100 text-ink-600',
                  )}
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span
                  className={cx(
                    'text-sm font-semibold',
                    isCurrent ? 'text-ink-900' : 'text-ink-600',
                  )}
                >
                  {step.label}
                </span>
              </span>
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="mx-3 hidden h-px flex-1 bg-mist-200 md:block"
                />
              ) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
