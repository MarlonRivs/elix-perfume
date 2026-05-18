'use client'

import { useEffect } from 'react'
import { AlertCircle } from 'lucide-react'

interface ErrorBoundaryProps {
  error: Error & { digest?: string }
  reset: () => void
}

export function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error('🔥 Error Boundary caught:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-elix-green flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-elix-green/95 border border-elix-gold/20 rounded-lg shadow-xl p-8 text-center space-y-6">
        <div className="flex justify-center">
          <AlertCircle className="w-12 h-12 text-red-400" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-elix-gold">¡Algo salió mal!</h1>
          <p className="text-sm text-elix-bone/70">
            Ocurrió un error inesperado. Intenta nuevamente.
          </p>
        </div>

        {process.env.NODE_ENV === 'development' && error.message && (
          <div className="bg-red-500/10 border border-red-500/20 rounded p-3 text-left">
            <p className="text-xs text-red-400 font-mono break-words">{error.message}</p>
          </div>
        )}

        <button
          onClick={reset}
          className="w-full px-4 py-3 rounded-lg bg-elix-gold text-elix-green font-semibold hover:bg-elix-gold/90 transition-colors"
        >
          Intentar de Nuevo
        </button>
      </div>
    </div>
  )
}
