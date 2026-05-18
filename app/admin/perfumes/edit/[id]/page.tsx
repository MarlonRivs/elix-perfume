import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/utils/supabase/server'
import PerfumeForm from '@/components/admin/perfume-form'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default async function EditPerfumePage({ params }: { params: Promise<{ id: string }> }) {
  const adminClient = createAdminClient()
  const supabase = adminClient || (await createClient())
  const { id } = await params

  const { data: perfume, error } = await supabase
    .from('perfumes')
    .select(`
      *,
      perfume_images (
        id,
        url,
        perfumes_id
      ),
      perfume_note_pyramids (
        id,
        perfume_id,
        sort_order,
        pyramid_level,
        note_tags_id,
        tone_tags (
          id,
          name,
          hex_color
        )
      ),
      reference_perfumes (
        id,
        name
      )
    `)
    .eq('id', id)
    .single()

  if (error || !perfume) {
    notFound()
  }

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
        <h1 className="text-3xl font-bold text-elix-gold mb-2">Editar Perfume</h1>
        <p className="text-elix-bone/70">{perfume.name}</p>
      </div>

      <PerfumeForm initialData={perfume} isEditing={true} />
    </div>
  )
}
