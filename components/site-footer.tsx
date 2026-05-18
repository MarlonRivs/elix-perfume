'use client'

import { usePathname } from 'next/navigation'

export function SiteFooter() {
  const pathname = usePathname()

  // NO mostrar footer en rutas de admin y login
  if (pathname.startsWith('/admin') || pathname === '/login') {
    return null
  }

  return (
    <footer
      id="contacto"
      className="border-t border-elix-gold/20 bg-elix-green py-16 text-center"
    >
      <div className="mx-auto max-w-2xl px-4">
        <p className="font-display text-4xl font-semibold text-elix-gold sm:text-5xl">
          Elix
        </p>
        <p className="mt-2 text-sm font-medium tracking-[0.25em] text-elix-gold uppercase">
          Tu nueva obsesión
        </p>
        <p className="mt-6 text-sm text-elix-bone/85">
          Cotizaciones y pedidos: usa el carrito y envía el formulario de
          consulta.
        </p>
        <p className="mt-4 text-sm text-elix-bone/80">
          © {new Date().getFullYear()} Elix. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
