import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cx } from '@/design-system/cx'

export type ServiceCardTone = 'brand' | 'plum' | 'gold'

const iconTone: Record<ServiceCardTone, string> = {
  brand: 'bg-brand-100 text-brand-800',
  plum: 'bg-plum-100 text-plum-800',
  gold: 'bg-gold-100 text-gold-800',
}

type Props = {
  icon: ReactNode
  title: string
  text: string
  href: string
  linkLabel?: string
  tone?: ServiceCardTone
  className?: string
}

export function ServiceCard({
  icon,
  title,
  text,
  href,
  linkLabel = 'Voir les tarifs',
  tone = 'brand',
  className,
}: Props) {
  const linkClass =
    'inline-flex min-h-11 items-center font-semibold text-brand-700 hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700'
  const isInternal = href.startsWith('/')

  return (
    <article
      className={cx(
        'flex flex-col gap-4 rounded-card border border-mist-200 bg-white p-6 shadow-sm md:p-8',
        className,
      )}
    >
      <div
        className={cx('grid size-13 place-items-center rounded-xl', iconTone[tone])}
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-ink-900">{title}</h3>
      <p className="max-w-[60ch] text-ink-600">{text}</p>
      {isInternal ? (
        <Link to={href} className={linkClass}>
          {linkLabel}
        </Link>
      ) : (
        <a href={href} className={linkClass}>
          {linkLabel}
        </a>
      )}
    </article>
  )
}
