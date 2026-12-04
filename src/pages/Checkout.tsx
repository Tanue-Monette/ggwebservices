import { useEffect } from 'react'
import { site } from '@/config/site'
import { Reveal } from '@/design-system/components/Reveal'

export function Checkout() {
  useEffect(() => {
    document.title = `${site.name} — Paiement`
  }, [])

  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-10 md:px-6 lg:px-16">
      <section>
        <h1 className="text-(length:--text-h1) font-bold leading-[1.15]">Paiement</h1>
        <p className="mt-4 max-w-[60ch] text-ink-600">[FLUX DE PAIEMENT PAYPAL À IMPLÉMENTER]</p>
      </section>
    </Reveal>
  )
}
