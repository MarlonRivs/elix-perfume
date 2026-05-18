'use client'

import { Edit, Trash2, Loader } from 'lucide-react'
import Link from 'next/link'
import { useState, useRef, useEffect } from 'react'
import { deletePerfume } from '@/lib/actions/admin'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

interface PerfumeActionsProps {
  perfumeId: number
  perfumeName?: string
}

export function PerfumeActions({ perfumeId, perfumeName }: PerfumeActionsProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const confirmRef = useRef<HTMLDivElement>(null)

  // Close confirmation on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (confirmRef.current && !confirmRef.current.contains(event.target as Node)) {
        setShowConfirm(false)
      }
    }

    if (showConfirm) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showConfirm])

  const handleDelete = async () => {
    setIsDeleting(true)

    try {
      const result = await deletePerfume(perfumeId)

      if (result.success) {
        toast.success(result.message || 'Perfume eliminado exitosamente')
        setShowConfirm(false)
        
        // Refresh la página después de un momento
        setTimeout(() => {
          router.refresh()
        }, 500)
      } else {
        toast.error(result.error || 'Error al eliminar perfume')
      }
    } catch (error: any) {
      toast.error(error.message || 'Error desconocido')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="flex items-center justify-end gap-3 relative">
      <Link
        href={`/admin/perfumes/edit/${perfumeId}`}
        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-elix-gold/10 text-elix-gold hover:bg-elix-gold/20 transition-colors text-xs font-medium"
      >
        <Edit className="w-4 h-4" />
        <span className="hidden sm:inline">Editar</span>
      </Link>

      {/* Delete Button */}
      <button
        onClick={() => setShowConfirm(true)}
        disabled={isDeleting}
        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isDeleting ? (
          <>
            <Loader className="w-4 h-4 animate-spin" />
            <span className="hidden sm:inline">Eliminando...</span>
          </>
        ) : (
          <>
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Eliminar</span>
          </>
        )}
      </button>

      {/* Confirmation Dialog */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div
            ref={confirmRef}
            className="bg-elix-green/95 border border-elix-gold/20 rounded-lg shadow-xl p-6 max-w-sm w-full mx-4 space-y-4"
          >
            <div>
              <h3 className="text-lg font-semibold text-elix-gold mb-2">
                ¿Eliminar perfume?
              </h3>
              <p className="text-sm text-elix-bone/80">
                {perfumeName && (
                  <>
                    Estás a punto de eliminar <span className="font-semibold">{perfumeName}</span>.
                  </>
                )}
              </p>
              <p className="text-xs text-elix-bone/60 mt-2">
                Se eliminarán:
              </p>
              <ul className="text-xs text-elix-bone/60 ml-4 mt-1 space-y-1">
                <li>• El perfume</li>
                <li>• Sus imágenes</li>
                <li>• Sus tonalidades</li>
              </ul>
            </div>

            <p className="text-xs text-red-400 font-medium">
              ⚠️ Esta acción no se puede deshacer
            </p>

            <div className="flex gap-3 pt-4 border-t border-elix-gold/10">
              <button
                onClick={() => setShowConfirm(false)}
                disabled={isDeleting}
                className="flex-1 px-4 py-2 rounded-lg bg-elix-gold/10 text-elix-gold hover:bg-elix-gold/20 transition-colors font-medium text-sm disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 disabled:bg-red-500/50 transition-colors font-medium text-sm flex items-center justify-center gap-2 disabled:cursor-not-allowed"
              >
                {isDeleting ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Eliminando...
                  </>
                ) : (
                  'Eliminar'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
