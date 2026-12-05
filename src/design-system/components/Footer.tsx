import { Link } from 'react-router'
import { logo } from '@/assets'
import { site } from '@/config/site'
import { cx } from '@/design-system/cx'

type Props = {
  className?: string
}

export function Footer({ className }: Props) {
  return (
    <footer className={cx('bg-ink-900 text-white', className)}>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3 md:px-6 lg:px-16">
        <div className="max-w-[60ch]">
          <p className="inline-flex items-center gap-2.5 text-lg font-semibold">
            <img
              src={logo.main}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-lg"
              decoding="async"
            />
            <span>{site.name}</span>
          </p>
          <p className="mt-2 text-mist-300">{site.tagline}</p>
        </div>

        <div>
          <p className="text-sm font-semibold">Contact</p>
          <ul className="mt-3 flex flex-col text-mist-300">
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="inline-flex min-h-11 items-center hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {site.contact.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.contact.phone}`}
                className="inline-flex min-h-11 items-center hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {site.contact.phone}
              </a>
            </li>
            <li className="py-3 text-sm">{site.contact.address}</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Informations</p>
          <Link
            to="/politique-de-confidentialite"
            className="mt-3 inline-flex min-h-11 items-center text-mist-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Politique de confidentialité
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-mist-300 sm:flex-row md:px-6 lg:px-16">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/services"
              className="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Services et tarifs
            </Link>
            <Link
              to="/politique-de-confidentialite"
              className="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
