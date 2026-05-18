import { createAdminClient } from './admin'
import sharp from 'sharp'

const BUCKET_NAME = 'perfume-images'
const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

/**
 * Redimensiona una imagen y la convierte a WebP
 * @param file File object de la imagen
 * @returns Promise<Buffer> con imagen optimizada
 */
export async function optimizeImage(file: File): Promise<Buffer> {
  const buffer = await file.arrayBuffer()
  
  // Usar sharp para optimizar: 
  // - Redimensionar a max 1000x1000
  // - Convertir a WebP
  // - Comprimir
  const optimized = await sharp(buffer)
    .resize(1000, 1000, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({ quality: 80 })
    .toBuffer()

  return optimized
}

/**
 * Sube una imagen de perfume a Supabase Storage
 * @param file File object
 * @param perfumeId ID del perfume
 * @returns Promise<{url: string, path: string}>
 */
export async function uploadPerfumeImage(
  file: File,
  perfumeId: number
): Promise<{ url: string; path: string }> {
  // Validar archivo
  if (file.size > MAX_FILE_SIZE) {
    throw new Error(`Archivo excede límite de ${MAX_FILE_SIZE / 1024 / 1024}MB`)
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error(`Tipo de archivo no permitido. Solo: ${ALLOWED_TYPES.join(', ')}`)
  }

  try {
    // Obtener cliente admin
    const adminClient = createAdminClient()
    if (!adminClient) {
      throw new Error('Admin client no disponible')
    }

    // Optimizar imagen
    const optimizedBuffer = await optimizeImage(file)

    // Generar path único
    const timestamp = Date.now()
    const randomId = Math.random().toString(36).substring(7)
    const extension = 'webp' // Todos se guardan como WebP
    const path = `perfumes/${perfumeId}/${timestamp}-${randomId}.${extension}`

    // Subir a Storage
    const { error: uploadError } = await adminClient.storage
      .from(BUCKET_NAME)
      .upload(path, optimizedBuffer, {
        contentType: 'image/webp',
        upsert: false,
      })

    if (uploadError) {
      throw new Error(`Error al subir imagen: ${uploadError.message}`)
    }

    // Obtener URL pública
    const { data } = adminClient.storage.from(BUCKET_NAME).getPublicUrl(path)

    return {
      url: data.publicUrl,
      path,
    }
  } catch (error: any) {
    console.error('❌ Error uploading image:', error)
    throw error
  }
}

/**
 * Elimina una imagen de Supabase Storage
 * @param path Ruta de la imagen en storage
 */
export async function deletePerfumeImage(path: string): Promise<void> {
  try {
    const adminClient = createAdminClient()
    if (!adminClient) {
      throw new Error('Admin client no disponible')
    }

    const { error } = await adminClient.storage
      .from(BUCKET_NAME)
      .remove([path])

    if (error) {
      throw new Error(`Error al eliminar imagen: ${error.message}`)
    }

    console.log(`✅ Imagen eliminada: ${path}`)
  } catch (error: any) {
    console.error('❌ Error deleting image:', error)
    throw error
  }
}

/**
 * Obtiene la URL pública de una imagen desde su path
 * @param path Ruta en storage
 */
export function getPerfumeImageUrl(path: string): string {
  const adminClient = createAdminClient()
  if (!adminClient) {
    throw new Error('Admin client no disponible')
  }

  const { data } = adminClient.storage.from(BUCKET_NAME).getPublicUrl(path)
  return data.publicUrl
}

/**
 * Extrae el path de una URL pública
 * Ej: https://...storage.../o/perfumes%2F123%2Ffile.webp?... → perfumes/123/file.webp
 */
export function extractPathFromUrl(url: string): string {
  try {
    const urlObj = new URL(url)
    const pathMatch = urlObj.pathname.match(/\/o\/(.+?)(\\?|$)/)
    if (pathMatch) {
      return decodeURIComponent(pathMatch[1])
    }
    throw new Error('No se pudo extraer path de URL')
  } catch (error) {
    console.error('Error extracting path from URL:', error)
    throw error
  }
}
