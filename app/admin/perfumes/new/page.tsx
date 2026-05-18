import PerfumeForm from '@/components/admin/perfume-form'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function NewPerfumePage() {
  return (
    <div className="px-6 sm:px-10 py-8 max-w-4xl mx-auto">
      <Link
        href="/admin/perfumes"
        className="inline-flex items-center gap-2 text-elix-gold hover:text-elix-gold/80 transition-colors mb-6 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-elix-gold mb-2">Agregar Nuevo Perfume</h1>
        <p className="text-elix-bone/70">Completa el formulario para crear un nuevo perfume</p>
      </div>

      <PerfumeForm />
    </div>
  )
}
