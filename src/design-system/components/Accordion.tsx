import { cx } from '@/design-system/cx'

export type AccordionItem = {
  id: string
  question: string
  answer: string
}

type Props = {
  items: AccordionItem[]
  /** Allow more than one panel open at once (native details behaviour). */
  className?: string
  headingLevel?: 'h2' | 'h3'
}

/**
 * FAQ accordion built on native `<details>` / `<summary>` for keyboard
 * access (Enter/Space on summary) without custom focus traps.
 */
export function Accordion({ items, className, headingLevel = 'h3' }: Props) {
  const Heading = headingLevel

  return (
    <div className={cx('flex flex-col divide-y divide-mist-200', className)}>
      {items.map((item) => (
        <details
          key={item.id}
          className="group border-mist-200 py-2 first:pt-0 last:pb-0"
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 [&::-webkit-details-marker]:hidden">
            <Heading className="min-w-0 flex-1 text-base font-semibold break-words text-ink-900 md:text-lg">
              {item.question}
            </Heading>
            <svg
              className="size-5 shrink-0 text-brand-700 transition-transform group-open:rotate-45"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M10 3.5a.75.75 0 0 1 .75.75v5h5a.75.75 0 0 1 0 1.5h-5v5a.75.75 0 0 1-1.5 0v-5h-5a.75.75 0 0 1 0-1.5h5v-5A.75.75 0 0 1 10 3.5Z" />
            </svg>
          </summary>
          <div className="max-w-[60ch] pb-4 text-ink-600">{item.answer}</div>
        </details>
      ))}
    </div>
  )
}
