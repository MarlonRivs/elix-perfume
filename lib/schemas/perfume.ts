import { z } from 'zod'

/**
 * Validación para imagen de perfume
 * - Tipo: JPEG, PNG, WebP
 * - Tamaño máx: 5MB
 */
export const perfumeImageSchema = z.object({
  file: z
    .instanceof(File)
    .refine((file) => file.size <= 5 * 1024 * 1024, 'La imagen no debe exceder 5MB')
    .refine(
      (file) => ['image/jpeg', 'image/png', 'image/webp'].includes(file.type),
      'Solo se permiten formatos JPG, PNG o WebP'
    ),
  url: z.string().optional(), // URL de imagen existente
})

/**
 * Validación para tonalidad/nota de pirámide
 */
export const pyramidNoteSchema = z.object({
  id: z.number().optional(),
  pyramid_level: z.enum(['top', 'heart', 'base']),
  note_tags_id: z.number().positive('Debes seleccionar una tonalidad'),
  sort_order: z.number().optional(),
})

/**
 * Validación para crear perfume
 */
export const createPerfumeSchema = z.object({
  name: z
    .string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  price: z
    .number()
    .min(0, 'El precio no puede ser negativo')
    .max(10000, 'El precio no puede exceder 10,000'),
  size_ml: z
    .number()
    .int('El tamaño debe ser un número entero')
    .min(10, 'El tamaño mínimo es 10ml')
    .max(500, 'El tamaño máximo es 500ml'),
  gender: z.enum(['Masculino', 'Femenino', 'Unisex']),
  description: z.string().max(1000, 'La descripción no puede exceder 1000 caracteres').optional(),
  reference_perfume_id: z
    .number()
    .positive('Debes seleccionar una marca válida'),
  is_active: z.boolean().default(true),
  images: z
    .array(z.union([z.instanceof(File), z.string()]))
    .max(2, 'Máximo 2 imágenes permitidas')
    .optional(),
})

/**
 * Validación para actualizar perfume
 */
export const updatePerfumeSchema = createPerfumeSchema.extend({
  id: z.number().positive('ID de perfume inválido'),
  images_to_delete: z.array(z.string()).optional(), // URLs de imágenes a eliminar
})

/**
 * Validación para actualizar tonalidades
 */
export const updatePerfumeNotesSchema = z.object({
  perfume_id: z.number().positive(),
  notes: z
    .array(pyramidNoteSchema)
    .max(15, 'Máximo 15 tonalidades permitidas (5 por nivel)')
    .optional(),
})

/**
 * Tipos TypeScript derivados de schemas
 */
export type CreatePerfumeInput = z.infer<typeof createPerfumeSchema>
export type UpdatePerfumeInput = z.infer<typeof updatePerfumeSchema>
export type UpdatePerfumeNotesInput = z.infer<typeof updatePerfumeNotesSchema>
export type PyramidNote = z.infer<typeof pyramidNoteSchema>
