import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { logo } from '@/assets'
import { site } from '@/config/site'
import { buttonClassName } from '@/design-system/components/buttonStyles'
import { cx } from '@/design-system/cx'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
] as const

type Props = {
  className?: string
}

export function Navbar({ className }: Props) {
  const dialogId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const [expanded, setExpanded] = useState(false)

  function openMenu() {
    dialogRef.current?.showModal()
    setExpanded(true)
  }

  function closeMenu() {
    dialogRef.current?.close()
  }

  function handleDialogClose() {
    setExpanded(false)
    menuButtonRef.current?.focus()
  }

  useEffect(() => {
    function onResize() {
      if (window.matchMedia('(min-width: 768px)').matches && dialogRef.current?.open) {
        dialogRef.current.close()
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cx(
      'inline-flex min-h-11 items-center px-2 font-medium text-ink-900 hover:text-brand-700',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700',
      isActive && 'text-brand-700',
    )

  return (
    <header
      className={cx(
        'sticky top-0 z-40 border-b border-mist-200 bg-mist-50/95 backdrop-blur-sm',
        className,
      )}
    >
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6 lg:px-16"
      >
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2.5 text-base font-bold text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
        >
          <img
            src={logo.main}
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-lg"
            decoding="async"
          />
          <span>{site.name}</span>
        </Link>

        <ul className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link to="/services" className={buttonClassName({ variant: 'primary', size: 'md' })}>
              Voir nos licences
            </Link>
          </li>
        </ul>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border-2 border-brand-700 text-brand-700 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          aria-expanded={expanded}
          aria-controls={dialogId}
          aria-haspopup="dialog"
          onClick={() => (expanded ? closeMenu() : openMenu())}
        >
          <span className="sr-only">{expanded ? 'Fermer le menu' : 'Menu'}</span>
          {expanded ? (
            <svg className="size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg className="size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label="Menu de navigation"
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-mist-50 p-0 open:flex open:flex-col md:hidden"
        onClose={handleDialogClose}
      >
        <div className="flex h-16 items-center justify-between border-b border-mist-200 px-4">
          <p className="inline-flex items-center gap-2.5 font-bold text-ink-900">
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
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border-2 border-brand-700 text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            onClick={closeMenu}
          >
            <span className="sr-only">Fermer le menu</span>
            <svg className="size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <ul className="flex flex-1 flex-col gap-2 px-4 py-6">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === '/'} className={linkClass} onClick={closeMenu}>
                {link.label}
              </NavLink>
            </li>
          ))}
          <li className="pt-4">
            <Link
              to="/services"
              className={buttonClassName({ variant: 'primary', size: 'lg', className: 'w-full' })}
              onClick={closeMenu}
            >
              Voir nos licences
            </Link>
          </li>
        </ul>
      </dialog>
    </header>
  )
}
