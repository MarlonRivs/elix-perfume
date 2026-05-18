'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  createPerfume,
  updatePerfume,
  getReferencePerfumes,
  getToneTags,
  updatePerfumeNotes,
} from '@/lib/actions/admin'
import { ImageUploader } from './image-uploader'
import { PyramidNotesEditor } from './pyramid-notes-editor'
import { createPerfumeSchema, updatePerfumeSchema } from '@/lib/schemas/perfume'
import { Loader } from 'lucide-react'
import type { PyramidNote } from '@/lib/schemas/perfume'

interface PerfumeFormProps {
  initialData?: any
  isEditing?: boolean
}

interface FormErrors {
  [key: string]: string | undefined
}

interface TonalityTag {
  id: number
  name: string
  hex_color: string | null
}

export default function PerfumeForm({ initialData, isEditing = false }: PerfumeFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [referencePerfumes, setReferencePerfumes] = useState<Array<{ id: number; name: string }>>([])
  const [toneTags, setToneTags] = useState<TonalityTag[]>([])

  // Form state
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    price: initialData?.price || 0,
    size_ml: initialData?.size_ml || 100,
    gender: initialData?.gender || 'Unisex',
    is_active: initialData?.is_active ?? true,
    reference_perfume_id: initialData?.reference_perfume_id || '',
  })

  const [imagesToDelete, setImagesToDelete] = useState<string[]>([])
  const [newImageFiles, setNewImageFiles] = useState<File[]>([])
  const [pyramidNotes, setPyramidNotes] = useState<PyramidNote[]>(
    initialData?.perfume_note_pyramids || []
  )

  // Load reference perfumes and tone tags
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const [refData, tagData] = await Promise.all([
          getReferencePerfumes(),
          getToneTags(),
        ])
        setReferencePerfumes(refData)
        setToneTags(tagData)
      } catch (error) {
        console.error('Error loading data:', error)
        toast.error('Error cargando datos')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as any
    const newValue = type === 'number' ? parseFloat(value) : value

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }))

    // Limpiar error de ese campo
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }
  }

  const handleImagesChange = (files: File[], urlsToDelete: string[]) => {
    setNewImageFiles(files)
    setImagesToDelete(urlsToDelete)
  }

  const handlePyramidNotesSave = async (notes: PyramidNote[]) => {
    if (!isEditing || !initialData?.id) return false

    try {
      const result = await updatePerfumeNotes({
        perfume_id: initialData.id,
        notes,
      })

      if (result.success) {
        toast.success(result.message)
        return true
      } else {
        toast.error(result.error || 'Error desconocido')
        return false
      }
    } catch (error: any) {
      toast.error(error.message)
      return false
    }
  }

  const validateForm = () => {
    const schema = isEditing ? updatePerfumeSchema : createPerfumeSchema

    try {
      schema.parse({
        ...formData,
        id: initialData?.id,
        images: newImageFiles,
        images_to_delete: imagesToDelete,
      })

      setErrors({})
      return true
    } catch (error: any) {
      const fieldErrors: FormErrors = {}

      if (error.issues) {
        error.issues.forEach((issue: any) => {
          const path = issue.path[0]
          fieldErrors[path] = issue.message
        })
      }

      setErrors(fieldErrors)
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Por favor corrige los errores')
      return
    }

    setSubmitting(true)

    try {
      const input = {
        ...formData,
        price: parseFloat(String(formData.price)),
        size_ml: parseInt(String(formData.size_ml)),
        reference_perfume_id: parseInt(String(formData.reference_perfume_id)),
        images: [...newImageFiles],
        images_to_delete: imagesToDelete,
        id: initialData?.id,
      }

      let result

      if (isEditing) {
        result = await updatePerfume(input)
      } else {
        result = await createPerfume(input)
      }

      if (result.success) {
        toast.success(result.message)
        // Esperar un momento antes de navegar
        setTimeout(() => {
          router.push('/admin/perfumes')
          router.refresh()
        }, 500)
      } else {
        toast.error(result.error || 'Error desconocido')
      }
    } catch (error: any) {
      console.error('Form submission error:', error)
      toast.error(error.message || 'Error al guardar perfume')
    } finally {
      setSubmitting(false)
    }
  }

  const existingImages = initialData?.perfume_images || []

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-elix-green/20 p-8 rounded-lg border border-elix-gold/20 shadow-lg max-w-3xl">
      {/* Sección Información General */}
      <div>
        <h2 className="text-xl font-semibold text-elix-gold mb-6 pb-3 border-b border-elix-gold/20">
          Información General
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-elix-bone mb-2">
              Nombre del Perfume *
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Ej: Jean Paul Gaultier"
              className={`w-full px-4 py-3 rounded-lg bg-elix-green/50 border text-elix-bone placeholder:text-elix-bone/40 focus:border-elix-gold focus:outline-none focus:ring-1 focus:ring-elix-gold/30 transition-colors ${
                errors.name ? 'border-red-500/50 bg-red-500/10' : 'border-elix-gold/20'
              }`}
              disabled={submitting}
              required
            />
            {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-elix-bone mb-2">
              Precio ($) *
            </label>
            <input
              name="price"
              type="number"
              step="0.01"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="0.00"
              className={`w-full px-4 py-3 rounded-lg bg-elix-green/50 border text-elix-bone placeholder:text-elix-bone/40 focus:border-elix-gold focus:outline-none focus:ring-1 focus:ring-elix-gold/30 transition-colors ${
                errors.price ? 'border-red-500/50 bg-red-500/10' : 'border-elix-gold/20'
              }`}
              disabled={submitting}
              required
            />
            {errors.price && <p className="text-xs text-red-400 mt-1">{errors.price}</p>}
          </div>

          {/* Size */}
          <div>
            <label className="block text-sm font-semibold text-elix-bone mb-2">
              Tamaño (ml) *
            </label>
            <input
              name="size_ml"
              type="number"
              value={formData.size_ml}
              onChange={handleInputChange}
              placeholder="100"
              className={`w-full px-4 py-3 rounded-lg bg-elix-green/50 border text-elix-bone placeholder:text-elix-bone/40 focus:border-elix-gold focus:outline-none focus:ring-1 focus:ring-elix-gold/30 transition-colors ${
                errors.size_ml ? 'border-red-500/50 bg-red-500/10' : 'border-elix-gold/20'
              }`}
              disabled={submitting}
              required
            />
            {errors.size_ml && <p className="text-xs text-red-400 mt-1">{errors.size_ml}</p>}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-semibold text-elix-bone mb-2">
              Género *
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-lg bg-elix-green/50 border text-elix-bone focus:border-elix-gold focus:outline-none focus:ring-1 focus:ring-elix-gold/30 transition-colors ${
                errors.gender ? 'border-red-500/50 bg-red-500/10' : 'border-elix-gold/20'
              }`}
              disabled={submitting}
            >
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Unisex">Unisex</option>
            </select>
            {errors.gender && <p className="text-xs text-red-400 mt-1">{errors.gender}</p>}
          </div>

          {/* Reference Perfume */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-elix-bone mb-2">
              Marca *
            </label>
            <select
              name="reference_perfume_id"
              value={formData.reference_perfume_id}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-lg bg-elix-green/50 border text-elix-bone focus:border-elix-gold focus:outline-none focus:ring-1 focus:ring-elix-gold/30 transition-colors ${
                errors.reference_perfume_id ? 'border-red-500/50 bg-red-500/10' : 'border-elix-gold/20'
              }`}
              disabled={submitting || loading}
            >
              <option value="">Selecciona una marca...</option>
              {referencePerfumes.map((ref) => (
                <option key={ref.id} value={ref.id}>
                  {ref.name}
                </option>
              ))}
            </select>
            {errors.reference_perfume_id && (
              <p className="text-xs text-red-400 mt-1">{errors.reference_perfume_id}</p>
            )}
          </div>

          {/* Active status */}
          <div className="md:col-span-2 flex items-center gap-3">
            <input
              type="checkbox"
              id="is_active"
              name="is_active"
              checked={formData.is_active}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  is_active: e.target.checked,
                }))
              }
              disabled={submitting}
              className="w-4 h-4 rounded border-elix-gold/20 accent-elix-gold"
            />
            <label htmlFor="is_active" className="text-sm font-medium text-elix-bone">
              Perfume Activo
            </label>
          </div>
        </div>
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-sm font-semibold text-elix-bone mb-2">Descripción</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Describe el aroma, las notas, la familia olfativa..."
          className={`w-full px-4 py-3 rounded-lg bg-elix-green/50 border text-elix-bone placeholder:text-elix-bone/40 focus:border-elix-gold focus:outline-none focus:ring-1 focus:ring-elix-gold/30 transition-colors h-32 resize-none ${
            errors.description ? 'border-red-500/50 bg-red-500/10' : 'border-elix-gold/20'
          }`}
          disabled={submitting}
        />
        {errors.description && <p className="text-xs text-red-400 mt-1">{errors.description}</p>}
      </div>

      {/* Imágenes */}
      <div>
        <h2 className="text-xl font-semibold text-elix-gold mb-6 pb-3 border-b border-elix-gold/20">
          Imágenes
        </h2>
        <ImageUploader
          maxImages={2}
          onImagesChange={handleImagesChange}
          existingImages={existingImages}
          disabled={submitting}
        />
      </div>

      {/* Pyramid Notes - solo en edición */}
      {isEditing && initialData?.id && (
        <div>
          <PyramidNotesEditor
            initialNotes={pyramidNotes}
            tonalityTags={toneTags}
            perfumeId={initialData.id}
            onSave={handlePyramidNotesSave}
            disabled={submitting}
          />
        </div>
      )}

      {/* Botones */}
      <div className="flex justify-end gap-4 pt-6 border-t border-elix-gold/20">
        <button
          type="button"
          onClick={() => router.back()}
          disabled={submitting}
          className="px-6 py-3 rounded-lg bg-elix-green/40 border border-elix-gold/20 text-elix-bone hover:bg-elix-green/60 disabled:opacity-50 transition-colors font-medium"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={submitting || loading}
          className="px-6 py-3 rounded-lg bg-elix-gold text-elix-green font-semibold hover:bg-elix-gold/90 disabled:bg-elix-gold/50 disabled:cursor-not-allowed transition-colors shadow-lg disabled:shadow-none flex items-center gap-2"
        >
          {submitting ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              Guardando...
            </>
          ) : isEditing ? (
            'Actualizar Perfume'
          ) : (
            'Crear Perfume'
          )}
        </button>
      </div>
    </form>
  )
}
