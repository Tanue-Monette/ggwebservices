import { useEffect } from 'react'
import { NavLink } from 'react-router'
import { site } from '@/config/site'
import { policyDocuments, policyLinks, type PolicyId } from '@/content/privacy'
import { Reveal } from '@/design-system/components/Reveal'
import { cx } from '@/design-system/cx'
import { setPageMeta } from '@/lib/pageMeta'

type Props = {
  policyId?: PolicyId
}

export function Privacy({ policyId = 'privacy' }: Props) {
  const doc = policyDocuments[policyId]

  useEffect(() => {
    setPageMeta(`${site.name} – ${doc.navLabel}`, doc.metaDescription)
  }, [doc.metaDescription, doc.navLabel])

  const sidebarNav = (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-ink-900">Politiques &amp; mentions</h2>
        <nav aria-label="Pages légales" className="flex flex-col gap-1.5 text-sm">
          {policyLinks.map((policy) => (
            <NavLink
              key={policy.id}
              to={policy.path}
              className={({ isActive }) =>
                cx(
                  'inline-flex min-h-11 items-center rounded-xl px-3 font-medium transition-colors',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700',
                  isActive
                    ? 'bg-brand-50 font-semibold text-brand-700'
                    : 'text-ink-600 hover:bg-mist-50 hover:text-brand-700',
                )
              }
            >
              {policy.navLabel}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-2 border-t border-mist-200 pt-5">
        <h2 className="text-lg font-semibold text-ink-900">Sommaire</h2>
        <nav aria-label="Sections de la page" className="flex flex-col gap-1 text-sm">
          {doc.sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="inline-flex min-h-10 items-center px-3 text-ink-600 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              {section.title}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )

  return (
    <section data-decor="calm" className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-16">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <aside>
            <details className="rounded-card border border-mist-200 bg-white p-6 lg:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-xl font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                Politiques &amp; sommaire
                <span aria-hidden="true" className="text-brand-700">
                  ▾
                </span>
              </summary>
              <div className="mt-4">{sidebarNav}</div>
            </details>

            <div className="sticky top-28 hidden rounded-card border border-mist-200 bg-white p-6 lg:block">
              {sidebarNav}
            </div>
          </aside>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8">
          <article className="flex flex-col gap-8 rounded-panel border border-mist-200 bg-white p-6 md:p-10">
            <header className="flex flex-col gap-3 border-b border-mist-200 pb-6">
              <p className="text-xs font-medium tracking-wider text-brand-700 uppercase">
                {doc.eyebrow}
              </p>
              <h1 className="text-(length:--text-h1) font-bold leading-tight text-ink-900">
                {doc.title}
              </h1>
              <p className="text-sm text-ink-600">{doc.updatedLabel}</p>
            </header>

            {doc.introParagraphs.length > 0 ? (
              <div className="flex flex-col gap-3">
                {doc.introParagraphs.map((paragraph) => (
                  <p key={paragraph} className="max-w-[60ch] text-base text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : null}

            {doc.sections.map((section) => (
              <section key={section.id} id={section.id} className="flex scroll-mt-28 flex-col gap-3">
                <h2 className="text-xl font-semibold text-ink-900">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="max-w-[60ch] text-base text-ink-600">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="flex list-disc flex-col gap-1.5 pl-5 text-base text-ink-600">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="max-w-[58ch]">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>
        </Reveal>
      </div>
    </section>
  )
}
