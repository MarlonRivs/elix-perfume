import { getPerfumesPaginated } from '@/lib/actions/admin'
import Link from 'next/link'
import Image from 'next/image'
import { Pagination } from '@/components/admin/pagination'
import { PerfumeActions } from '@/components/admin/perfume-actions'
import { Plus } from 'lucide-react'

export default async function AdminPerfumesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const params = await searchParams
  const page = parseInt(params.page || '1', 10)
  const result = await getPerfumesPaginated(page)
  
  console.log('🎯 AdminPerfumesPage - Result:', {
    perfumesCount: result.perfumes.length,
    totalCount: result.totalCount,
    totalPages: result.totalPages,
    currentPage: result.currentPage
  })

  const { perfumes, totalPages, currentPage, totalCount } = result

  return (
    <div className="px-6 sm:px-10 py-8 max-w-7xl mx-auto">
      {/* Header con título y botón */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-4xl font-bold text-elix-gold mb-2">Administrar Perfumes</h1>
            <p className="text-elix-bone/70 text-sm">
              Total: <span className="font-semibold text-elix-gold">{totalCount}</span> perfumes
            </p>
          </div>
          <Link
            href="/admin/perfumes/new"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-elix-gold text-elix-green font-semibold hover:bg-elix-gold/90 transition-colors shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Agregar Perfume
          </Link>
        </div>
      </div>

      {/* Tabla */}
      {perfumes.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <div className="bg-elix-green/30 border border-elix-gold/20 rounded-lg overflow-hidden shadow-md">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-elix-gold/10 border-b border-elix-gold/20">
                    <th className="px-6 py-4 font-semibold text-elix-gold">Imagen</th>
                    <th className="px-6 py-4 font-semibold text-elix-gold">Nombre</th>
                    <th className="px-6 py-4 font-semibold text-elix-gold">Marca</th>
                    <th className="px-6 py-4 font-semibold text-elix-gold">Tamaño</th>
                    <th className="px-6 py-4 font-semibold text-elix-gold">Precio</th>
                    <th className="px-6 py-4 font-semibold text-elix-gold text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {perfumes.map((perfume: any, idx: number) => {
                    const imageUrl = perfume.perfume_images?.[0]?.url
                    const brandName = (perfume.reference_perfumes as any)?.name || 'Sin marca'

                    return (
                      <tr
                        key={perfume.id}
                        className={`border-b border-elix-gold/10 transition-colors ${
                          idx % 2 === 0 ? 'bg-elix-green/5' : 'bg-transparent'
                        } hover:bg-elix-gold/5`}
                      >
                        <td className="px-6 py-4">
                          {imageUrl ? (
                            <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-elix-green/20 border border-elix-gold/20">
                              <Image
                                src={imageUrl}
                                alt={perfume.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                          ) : (
                            <div className="h-12 w-12 rounded-lg bg-elix-gold/10 flex items-center justify-center text-elix-gold/40 text-xs font-bold">
                              N/A
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-medium text-elix-bone">{perfume.name}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-elix-bone/70">{brandName}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-elix-bone/70">{perfume.size_ml}ml</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-elix-gold font-semibold">${perfume.price}</span>
                        </td>
                         <td className="px-6 py-4">
                           <PerfumeActions perfumeId={perfume.id} perfumeName={perfume.name} />
                         </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Paginación */}
          {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} />}
        </>
      ) : (
        <div className="text-center py-16">
          <div className="text-elix-gold/40 mb-4 text-5xl">◯</div>
          <h3 className="text-xl font-semibold text-elix-bone/70 mb-2">No hay perfumes</h3>
          <p className="text-elix-bone/50 mb-6">Comienza agregando tu primer perfume</p>
          <Link
            href="/admin/perfumes/new"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-elix-gold text-elix-green font-semibold hover:bg-elix-gold/90 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Crear Perfume
          </Link>
        </div>
      )}
    </div>
  )
}
