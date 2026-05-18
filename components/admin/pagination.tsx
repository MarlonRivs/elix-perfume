'use client'

import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  baseUrl?: string
}

export function Pagination({ currentPage, totalPages, baseUrl = '/admin/perfumes' }: PaginationProps) {
  const pages = []

  // Generar números de página (máx 5 visibles)
  const startPage = Math.max(1, currentPage - 2)
  const endPage = Math.min(totalPages, currentPage + 2)

  if (startPage > 1) {
    pages.push(1)
    if (startPage > 2) pages.push(-1) // -1 = ellipsis
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i)
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) pages.push(-1) // -1 = ellipsis
    pages.push(totalPages)
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-8 pb-8 flex-wrap">
      {/* Botón Anterior */}
      {currentPage > 1 ? (
        <Link
          href={`${baseUrl}?page=${currentPage - 1}`}
          className="flex items-center gap-1 px-3 py-2 rounded-lg bg-elix-gold/10 text-elix-gold hover:bg-elix-gold/20 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Anterior</span>
        </Link>
      ) : (
        <div className="flex items-center gap-1 px-3 py-2 rounded-lg bg-elix-gold/5 text-elix-gold/40 cursor-not-allowed">
          <ChevronLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Anterior</span>
        </div>
      )}

      {/* Números de página */}
      <div className="flex items-center gap-1">
        {pages.map((page, idx) => {
          if (page === -1) {
            return (
              <span key={`ellipsis-${idx}`} className="px-2 py-1 text-elix-bone/50">
                ...
              </span>
            )
          }

          const isActive = page === currentPage

          return (
            <Link
              key={page}
              href={`${baseUrl}?page=${page}`}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-elix-gold text-elix-green'
                  : 'bg-elix-gold/10 text-elix-gold hover:bg-elix-gold/20'
              }`}
            >
              {page}
            </Link>
          )
        })}
      </div>

      {/* Botón Siguiente */}
      {currentPage < totalPages ? (
        <Link
          href={`${baseUrl}?page=${currentPage + 1}`}
          className="flex items-center gap-1 px-3 py-2 rounded-lg bg-elix-gold/10 text-elix-gold hover:bg-elix-gold/20 transition-colors"
        >
          <span className="text-sm font-medium">Siguiente</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      ) : (
        <div className="flex items-center gap-1 px-3 py-2 rounded-lg bg-elix-gold/5 text-elix-gold/40 cursor-not-allowed">
          <span className="text-sm font-medium">Siguiente</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      )}

      {/* Info de página */}
      <div className="text-xs text-elix-bone/60 ml-4">
        Página {currentPage} de {totalPages}
      </div>
    </div>
  )
}
