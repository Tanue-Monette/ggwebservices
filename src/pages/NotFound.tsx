import { useEffect } from 'react'
import { Link } from 'react-router'
import { site } from '@/config/site'
import { buttonClassName } from '@/design-system/components/buttonStyles'
import { Reveal } from '@/design-system/components/Reveal'
import { Blob, ContourLines } from '@/design-system/decor'
import { setPageMeta } from '@/lib/pageMeta'

export function NotFound() {
  useEffect(() => {
    setPageMeta(
      `${site.name} — Page introuvable`,
      'Cette page est introuvable. Revenez à l’accueil ggwebservice.',
    )
  }, [])

  return (
    <Reveal
      variant="scale"
      className="mx-auto flex max-w-xl flex-col items-center px-4 py-16 text-center md:px-6 md:py-24 lg:px-16"
    >
      <section data-decor="calm" className="flex w-full flex-col items-center">
        <div aria-hidden="true" className="relative mb-6 h-36 w-64 overflow-hidden">
          <Blob tone="brand" className="top-2 left-1/2 size-32 -translate-x-1/2 opacity-80 blur-none" />
          <ContourLines className="bottom-2 left-0 w-full" />
          <span className="absolute top-6 left-10 size-7 rounded-full bg-plum-100" />
          <span className="absolute top-4 right-12 size-5 rounded-full bg-gold-200" />
        </div>

        <p className="rounded-full border border-mist-200 bg-white px-5 py-1.5 text-(length:--text-h2) font-bold text-brand-700">
          Erreur 404
        </p>

        <h1 className="mt-6 text-(length:--text-h2) font-bold leading-tight text-ink-900">
          Cette page est introuvable
        </h1>
        <p className="mt-3 max-w-[60ch] text-pretty text-base text-ink-600">
          Le lien que vous avez suivi semble déplacé ou supprimé. Revenez à l’accueil pour découvrir
          nos services de visibilité locale.
        </p>

        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
          <Link to="/" className={buttonClassName({ variant: 'accent', size: 'lg' })}>
            Retour à l’accueil
          </Link>
          <Link to="/contact" className={buttonClassName({ variant: 'ghost', size: 'lg' })}>
            Nous contacter
          </Link>
        </div>
      </section>
    </Reveal>
  )
}
