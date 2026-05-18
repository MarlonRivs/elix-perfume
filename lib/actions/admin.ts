'use server'

import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/utils/supabase/server'
import {
  createPerfumeSchema,
  updatePerfumeSchema,
  updatePerfumeNotesSchema,
  type CreatePerfumeInput,
  type UpdatePerfumeInput,
  type UpdatePerfumeNotesInput,
} from '@/lib/schemas/perfume'
import { uploadPerfumeImage, deletePerfumeImage, extractPathFromUrl } from '@/lib/supabase/storage'
import { revalidatePath } from 'next/cache'

const ITEMS_PER_PAGE = 20

/**
 * Obtiene perfumes paginados para el dashboard admin
 */
export async function getPerfumesPaginated(page: number = 1) {
  const adminClient = createAdminClient()
  const supabase = adminClient || (await createClient())

  if (page < 1) page = 1
  const offset = (page - 1) * ITEMS_PER_PAGE

  console.log('📍 getPerfumesPaginated - page:', page, 'offset:', offset)

  // Obtener total
  const { count, error: countError } = await supabase
    .from('perfumes')
    .select('*', { count: 'exact', head: true })

  if (countError) {
    console.error('❌ Error getting count:', countError)
    return { perfumes: [], totalPages: 0, currentPage: 1, totalCount: 0 }
  }

  const totalCount = count || 0
  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE)

  // Obtener perfumes
  const { data: perfumes, error } = await supabase
    .from('perfumes')
    .select(`
      id,
      name,
      price,
      size_ml,
      is_active,
      created_at,
      perfume_images(url),
      reference_perfumes(name)
    `)
    .order('name', { ascending: true })
    .range(offset, offset + ITEMS_PER_PAGE - 1)

  if (error) {
    console.error('❌ Error fetching perfumes:', error)
    return { perfumes: [], totalPages, currentPage: page, totalCount }
  }

  return {
    perfumes: perfumes || [],
    totalPages,
    currentPage: page,
    totalCount,
  }
}

/**
 * Obtiene todos los tone_tags disponibles
 */
export async function getToneTags() {
  const adminClient = createAdminClient()
  const supabase = adminClient || (await createClient())

  const { data, error } = await supabase
    .from('tone_tags')
    .select('id, name, hex_color')
    .order('name', { ascending: true })

  if (error) {
    console.error('❌ Error fetching tone tags:', error)
    return []
  }

  return data || []
}

/**
 * Obtiene un perfume individual para edición
 */
export async function getPerfumeById(id: number) {
  const adminClient = createAdminClient()
  const supabase = adminClient || (await createClient())

  const { data: perfume, error } = await supabase
    .from('perfumes')
    .select(`
      *,
      perfume_images(id, url),
      perfume_note_pyramids(
        id,
        pyramid_level,
        note_tags_id,
        sort_order,
        tone_tags(id, name, hex_color)
      ),
      reference_perfumes(id, name)
    `)
    .eq('id', id)
    .single()

  if (error || !perfume) {
    return null
  }

  return perfume
}

/**
 * Obtiene todos los reference_perfumes para el dropdown
 */
export async function getReferencePerfumes() {
  const adminClient = createAdminClient()
  const supabase = adminClient || (await createClient())

  const { data, error } = await supabase
    .from('reference_perfumes')
    .select('id, name')
    .order('name', { ascending: true })

  if (error) {
    console.error('❌ Error fetching reference perfumes:', error)
    return []
  }

  return data || []
}

/**
 * Crea un nuevo perfume con imágenes
 */
export async function createPerfume(
  input: Omit<CreatePerfumeInput, 'images'> & { images?: (File | string)[] }
) {
  try {
    // Validar input
    const validatedInput = createPerfumeSchema.parse(input)

    const adminClient = createAdminClient()
    if (!adminClient) {
      throw new Error('Admin client no disponible')
    }

    console.log('✨ Creating perfume:', validatedInput.name)

    // 1. Crear perfume
    const { data: perfumeData, error: perfumeError } = await adminClient
      .from('perfumes')
      .insert([
        {
          name: validatedInput.name,
          description: validatedInput.description,
          price: validatedInput.price,
          size_ml: validatedInput.size_ml,
          gender: validatedInput.gender,
          is_active: validatedInput.is_active,
          reference_perfume_id: validatedInput.reference_perfume_id,
        },
      ])
      .select()
      .single()

    if (perfumeError) throw new Error(`Error creando perfume: ${perfumeError.message}`)
    if (!perfumeData) throw new Error('No se pudo crear perfume')

    const perfumeId = perfumeData.id

    // 2. Subir imágenes
    const uploadedImages: { url: string; path: string }[] = []
    if (validatedInput.images && validatedInput.images.length > 0) {
      for (const image of validatedInput.images) {
        try {
          if (image instanceof File) {
            console.log(`📸 Uploading image for perfume ${perfumeId}...`)
            const uploadedImage = await uploadPerfumeImage(image, perfumeId)
            uploadedImages.push(uploadedImage)
          }
        } catch (imageError) {
          console.error('⚠️ Error uploading image (continuando...):', imageError)
          // No cancelar todo si falla una imagen
        }
      }
    }

    // 3. Crear registros en perfume_images
    if (uploadedImages.length > 0) {
      const imageRecords = uploadedImages.map((img) => ({
        perfumes_id: perfumeId,
        url: img.url,
      }))

      const { error: imageError } = await adminClient
        .from('perfume_images')
        .insert(imageRecords)

      if (imageError) {
        console.error('⚠️ Error creating image records:', imageError)
        // No cancelar todo si falla esto
      }
    }

    revalidatePath('/admin/perfumes')

    return {
      success: true,
      id: perfumeId,
      message: `Perfume "${validatedInput.name}" creado exitosamente`,
    }
  } catch (error: any) {
    console.error('❌ Error in createPerfume:', error)
    return {
      success: false,
      error: error.message || 'Error desconocido al crear perfume',
    }
  }
}

/**
 * Actualiza un perfume existente
 */
export async function updatePerfume(
  input: Omit<UpdatePerfumeInput, 'images'> & { images?: (File | string)[] }
) {
  try {
    // Validar input
    const validatedInput = updatePerfumeSchema.parse(input)
    const perfumeId = validatedInput.id

    const adminClient = createAdminClient()
    if (!adminClient) {
      throw new Error('Admin client no disponible')
    }

    console.log('✏️ Updating perfume:', perfumeId)

    // 1. Actualizar datos del perfume
    const { error: updateError } = await adminClient
      .from('perfumes')
      .update({
        name: validatedInput.name,
        description: validatedInput.description,
        price: validatedInput.price,
        size_ml: validatedInput.size_ml,
        gender: validatedInput.gender,
        is_active: validatedInput.is_active,
        reference_perfume_id: validatedInput.reference_perfume_id,
      })
      .eq('id', perfumeId)

    if (updateError) throw new Error(`Error actualizando perfume: ${updateError.message}`)

    // 2. Manejar imágenes a eliminar
    if (validatedInput.images_to_delete && validatedInput.images_to_delete.length > 0) {
      for (const imageUrl of validatedInput.images_to_delete) {
        try {
          const path = extractPathFromUrl(imageUrl)
          await deletePerfumeImage(path)

          // Eliminar registro de DB
          await adminClient.from('perfume_images').delete().eq('url', imageUrl)
        } catch (error) {
          console.error('⚠️ Error deleting image:', error)
          // Continuar con el resto
        }
      }
    }

    // 3. Subir nuevas imágenes
    const uploadedImages: { url: string; path: string }[] = []
    if (validatedInput.images && validatedInput.images.length > 0) {
      for (const image of validatedInput.images) {
        if (image instanceof File) {
          try {
            console.log(`📸 Uploading new image for perfume ${perfumeId}...`)
            const uploadedImage = await uploadPerfumeImage(image, perfumeId)
            uploadedImages.push(uploadedImage)
          } catch (imageError) {
            console.error('⚠️ Error uploading image:', imageError)
            // Continuar
          }
        }
      }
    }

    // 4. Crear registros en perfume_images
    if (uploadedImages.length > 0) {
      const imageRecords = uploadedImages.map((img) => ({
        perfumes_id: perfumeId,
        url: img.url,
      }))

      const { error: imageError } = await adminClient
        .from('perfume_images')
        .insert(imageRecords)

      if (imageError) {
        console.error('⚠️ Error creating image records:', imageError)
      }
    }

    revalidatePath('/admin/perfumes')
    revalidatePath(`/admin/perfumes/edit/${perfumeId}`)

    return {
      success: true,
      message: `Perfume "${validatedInput.name}" actualizado exitosamente`,
    }
  } catch (error: any) {
    console.error('❌ Error in updatePerfume:', error)
    return {
      success: false,
      error: error.message || 'Error desconocido al actualizar perfume',
    }
  }
}

/**
 * Elimina un perfume y todas sus relaciones
 */
export async function deletePerfume(id: number) {
  try {
    const adminClient = createAdminClient()
    if (!adminClient) {
      throw new Error('Admin client no disponible')
    }

    console.log('🗑️ Deleting perfume:', id)

    // 1. Obtener imágenes para eliminar de Storage
    const { data: images } = await adminClient
      .from('perfume_images')
      .select('url')
      .eq('perfumes_id', id)

    // 2. Eliminar imágenes de Storage
    if (images && images.length > 0) {
      for (const image of images) {
        try {
          const path = extractPathFromUrl(image.url)
          await deletePerfumeImage(path)
        } catch (error) {
          console.error('⚠️ Error deleting image from storage:', error)
          // Continuar con eliminación de DB
        }
      }
    }

    // 3. Eliminar de base de datos (en orden de dependencias)
    // Primero pyramid notes
    const { error: notesError } = await adminClient
      .from('perfume_note_pyramids')
      .delete()
      .eq('perfume_id', id)

    if (notesError) throw new Error(`Error eliminando notas: ${notesError.message}`)

    // Luego imágenes
    const { error: imagesError } = await adminClient
      .from('perfume_images')
      .delete()
      .eq('perfumes_id', id)

    if (imagesError) throw new Error(`Error eliminando imágenes: ${imagesError.message}`)

    // Finalmente perfume
    const { error: perfumeError } = await adminClient
      .from('perfumes')
      .delete()
      .eq('id', id)

    if (perfumeError) throw new Error(`Error eliminando perfume: ${perfumeError.message}`)

    revalidatePath('/admin/perfumes')

    return {
      success: true,
      message: 'Perfume eliminado exitosamente',
    }
  } catch (error: any) {
    console.error('❌ Error in deletePerfume:', error)
    return {
      success: false,
      error: error.message || 'Error desconocido al eliminar perfume',
    }
  }
}

/**
 * Actualiza las tonalidades de un perfume
 */
export async function updatePerfumeNotes(input: UpdatePerfumeNotesInput) {
  try {
    // Validar input
    const validatedInput = updatePerfumeNotesSchema.parse(input)
    const perfumeId = validatedInput.perfume_id

    const adminClient = createAdminClient()
    if (!adminClient) {
      throw new Error('Admin client no disponible')
    }

    console.log('🎵 Updating notes for perfume:', perfumeId)

    // 1. Eliminar notas existentes
    const { error: deleteError } = await adminClient
      .from('perfume_note_pyramids')
      .delete()
      .eq('perfume_id', perfumeId)

    if (deleteError) throw new Error(`Error eliminando notas anteriores: ${deleteError.message}`)

    // 2. Insertar nuevas notas
    if (validatedInput.notes && validatedInput.notes.length > 0) {
      const notesData = validatedInput.notes.map((note, idx) => ({
        perfume_id: perfumeId,
        pyramid_level: note.pyramid_level,
        note_tags_id: note.note_tags_id,
        sort_order: note.sort_order ?? idx,
      }))

      const { error: insertError } = await adminClient
        .from('perfume_note_pyramids')
        .insert(notesData)

      if (insertError) throw new Error(`Error creando notas: ${insertError.message}`)
    }

    revalidatePath(`/admin/perfumes/edit/${perfumeId}`)

    return {
      success: true,
      message: 'Tonalidades actualizadas exitosamente',
    }
  } catch (error: any) {
    console.error('❌ Error in updatePerfumeNotes:', error)
    return {
      success: false,
      error: error.message || 'Error desconocido al actualizar tonalidades',
    }
  }
}
