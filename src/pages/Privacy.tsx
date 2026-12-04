import { useEffect } from 'react'
import { site } from '@/config/site'
import { privacyCopy, privacySections } from '@/content/privacy'
import { Reveal } from '@/design-system/components/Reveal'
import { setPageMeta } from '@/lib/pageMeta'

export function Privacy() {
  useEffect(() => {
    setPageMeta(`${site.name} — Politique de confidentialité`, privacyCopy.metaDescription)
  }, [])

  const toc = (
    <nav aria-label="Sections de la politique" className="flex flex-col gap-2 text-sm">
      {privacySections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="inline-flex min-h-11 items-center text-ink-600 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
        >
          {section.title}
        </a>
      ))}
    </nav>
  )

  return (
    <section data-decor="calm" className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-16">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <aside>
            <details className="rounded-card border border-mist-200 bg-white p-6 lg:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-xl font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                {privacyCopy.tocLabel}
                <span aria-hidden="true" className="text-brand-700">
                  ▾
                </span>
              </summary>
              <div className="mt-4">{toc}</div>
            </details>

            <div className="sticky top-28 hidden flex-col gap-3 rounded-card border border-mist-200 bg-white p-6 lg:flex">
              <h2 className="text-xl font-semibold text-ink-900">{privacyCopy.tocLabel}</h2>
              {toc}
            </div>
          </aside>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8">
          <article className="flex flex-col gap-8 rounded-panel border border-mist-200 bg-white p-6 md:p-10">
            <header className="flex flex-col gap-3 border-b border-mist-200 pb-6">
              <p className="text-xs font-medium tracking-wider text-brand-700 uppercase">
                {privacyCopy.eyebrow}
              </p>
              <h1 className="text-(length:--text-h1) font-bold leading-tight text-ink-900">
                {privacyCopy.title}
              </h1>
              <p className="text-sm text-ink-600">{privacyCopy.updatedLabel}</p>
              {privacyCopy.status === 'draft' ? (
                <p className="rounded-card bg-gold-100 px-4 py-2 text-sm font-medium text-ink-900">
                  Statut : brouillon — à valider après avis juridique.
                </p>
              ) : null}
            </header>

            {privacySections.map((section) => (
              <section key={section.id} id={section.id} className="flex scroll-mt-28 flex-col gap-3">
                <h2 className="text-xl font-semibold text-ink-900">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="max-w-[60ch] text-base text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </Reveal>
      </div>
    </section>
  )
}
