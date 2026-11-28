import { cx } from '@/design-system/cx'

type Props = {
  planName: string
  period: string
  subtotal: string
  taxes: string
  total: string
  currency: string
  /** Visible label for the mobile <details> summary. */
  summaryLabel?: string
  className?: string
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-sm">
      <dt className="shrink-0 text-ink-600">{label}</dt>
      <dd className="min-w-0 text-right font-medium break-words text-ink-900">{value}</dd>
    </div>
  )
}

function SummaryBody({
  planName,
  period,
  subtotal,
  taxes,
  total,
  currency,
}: Omit<Props, 'summaryLabel' | 'className'>) {
  return (
    <dl className="flex flex-col gap-3">
      <div className="flex flex-col gap-1 border-b border-mist-200 pb-3">
        <dt className="text-sm text-ink-600">Offre</dt>
        <dd className="font-semibold text-ink-900">{planName}</dd>
        <dd className="text-sm text-ink-600">{period}</dd>
      </div>
      <Row label="Sous-total" value={`${subtotal} ${currency}`} />
      <Row label="Taxes" value={`${taxes} ${currency}`} />
      <div className="flex items-baseline justify-between gap-4 border-t border-mist-200 pt-3">
        <dt className="text-base font-semibold text-ink-900">Total</dt>
        <dd className="text-base font-bold text-ink-900">
          {total} {currency}
        </dd>
      </div>
    </dl>
  )
}

export function OrderSummary({
  planName,
  period,
  subtotal,
  taxes,
  total,
  currency,
  summaryLabel = 'Récapitulatif de commande',
  className,
}: Props) {
  const body = (
    <SummaryBody
      planName={planName}
      period={period}
      subtotal={subtotal}
      taxes={taxes}
      total={total}
      currency={currency}
    />
  )

  return (
    <aside
      className={cx(
        'rounded-lg border border-mist-200 bg-white p-4 shadow-sm md:p-6',
        className,
      )}
    >
      {/* Mobile: collapsible, open by default */}
      <details className="group md:hidden" open>
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 [&::-webkit-details-marker]:hidden">
          <span>{summaryLabel}</span>
          <svg
            className="size-5 shrink-0 text-ink-600 transition-transform group-open:rotate-180"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </summary>
        <div className="mt-4">{body}</div>
      </details>

      {/* Desktop: always expanded */}
      <div className="hidden md:block">
        <h2 className="mb-4 text-lg font-semibold text-ink-900">{summaryLabel}</h2>
        {body}
      </div>
    </aside>
  )
}
