'use client'

import { AlertCircle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function AdminPerfumesError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="px-6 sm:px-10 py-8 max-w-7xl mx-auto">
      <Link
        href="/admin/perfumes"
        className="inline-flex items-center gap-2 text-elix-gold hover:text-elix-gold/80 transition-colors mb-6 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver
      </Link>

      <div className="flex items-start gap-4 p-6 rounded-lg border border-red-500/20 bg-red-500/10">
        <AlertCircle className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-red-400 mb-2">Error al cargar perfumes</h2>
          <p className="text-sm text-red-400/80 mb-4">
            {error.message || 'Ocurrió un error inesperado al cargar los perfumes.'}
          </p>
          <button
            onClick={reset}
            className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 font-medium text-sm transition-colors"
          >
            Intentar de Nuevo
          </button>
        </div>
      </div>
    </div>
  )
}
