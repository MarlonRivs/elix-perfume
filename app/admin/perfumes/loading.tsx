export default function AdminPerfumesLoading() {
  return (
    <div className="px-6 sm:px-10 py-8 max-w-7xl mx-auto">
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="space-y-2">
            <div className="h-10 w-72 bg-elix-gold/20 rounded-lg animate-pulse" />
            <div className="h-5 w-48 bg-elix-gold/10 rounded animate-pulse" />
          </div>
          <div className="h-12 w-44 bg-elix-gold/20 rounded-lg animate-pulse" />
        </div>
      </div>

      {/* Table skeleton */}
      <div className="bg-elix-green/30 border border-elix-gold/20 rounded-lg overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-elix-gold/10 border-b border-elix-gold/20">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <th key={i} className="px-6 py-4">
                    <div className="h-4 bg-elix-gold/20 rounded w-20 animate-pulse" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(10)].map((_, rowIdx) => (
                <tr key={rowIdx} className="border-b border-elix-gold/10">
                  <td className="px-6 py-4">
                    <div className="h-12 w-12 bg-elix-gold/20 rounded animate-pulse" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-elix-gold/20 rounded w-32 animate-pulse" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-elix-gold/20 rounded w-24 animate-pulse" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-elix-gold/20 rounded w-20 animate-pulse" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-elix-gold/20 rounded w-20 animate-pulse" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-3">
                      <div className="h-8 w-16 bg-elix-gold/20 rounded animate-pulse" />
                      <div className="h-8 w-16 bg-elix-gold/20 rounded animate-pulse" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination skeleton */}
      <div className="mt-8 flex items-center justify-center gap-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-9 w-9 bg-elix-gold/20 rounded animate-pulse" />
        ))}
      </div>
    </div>
  )
}
