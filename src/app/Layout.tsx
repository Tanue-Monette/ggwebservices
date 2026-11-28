import { Outlet } from 'react-router'
import { Footer } from '@/design-system/components/Footer'
import { Navbar } from '@/design-system/components/Navbar'
import { SkipLink } from '@/design-system/components/SkipLink'

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col font-sans text-ink-900">
      <SkipLink />
      <Navbar />
      <main id="contenu-principal" className="w-full flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
