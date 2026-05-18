'use client'

import { useState, useRef } from 'react'
import { Upload, X, AlertCircle } from 'lucide-react'
import Image from 'next/image'

interface ImageUploaderProps {
  maxImages?: number
  onImagesChange?: (files: File[], urlsToDelete: string[]) => void
  existingImages?: Array<{ url: string; id?: number }>
  disabled?: boolean
}

export function ImageUploader({
  maxImages = 2,
  onImagesChange,
  existingImages = [],
  disabled = false,
}: ImageUploaderProps) {
  const [newFiles, setNewFiles] = useState<File[]>([])
  const [existingToDelete, setExistingToDelete] = useState<string[]>([])
  const [error, setError] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const currentImageCount = existingImages.length - existingToDelete.length + newFiles.length

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('')
    const files = Array.from(e.target.files || [])

    // Validar cantidad
    if (currentImageCount + files.length > maxImages) {
      setError(`Máximo ${maxImages} imágenes permitidas`)
      return
    }

    // Validar cada archivo
    for (const file of files) {
      if (file.size > 5 * 1024 * 1024) {
        setError(`${file.name} excede 5MB`)
        return
      }
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        setError(`${file.name} no es JPG, PNG o WebP`)
        return
      }
    }

    const updatedFiles = [...newFiles, ...files]
    setNewFiles(updatedFiles)
    onImagesChange?.(updatedFiles, existingToDelete)

    // Limpiar input
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleRemoveNew = (index: number) => {
    const updatedFiles = newFiles.filter((_, i) => i !== index)
    setNewFiles(updatedFiles)
    onImagesChange?.(updatedFiles, existingToDelete)
  }

  const handleRemoveExisting = (url: string) => {
    const updated = existingToDelete.includes(url)
      ? existingToDelete.filter((u) => u !== url)
      : [...existingToDelete, url]
    setExistingToDelete(updated)
    onImagesChange?.(newFiles, updated)
  }

  const remainingSlots = maxImages - currentImageCount

  return (
    <div className="space-y-4">
      {/* Error message */}
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
          <AlertCircle className="w-4 h-4 text-red-400" />
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {/* Existing images */}
      {existingImages.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-elix-bone mb-3">Imágenes Actuales</p>
          <div className="grid grid-cols-2 gap-3">
            {existingImages.map((img) => {
              const isMarkedForDelete = existingToDelete.includes(img.url)
              return (
                <div
                  key={img.id || img.url}
                  className={`relative rounded-lg overflow-hidden border-2 transition-all ${
                    isMarkedForDelete
                      ? 'border-red-500/50 opacity-50 bg-red-500/10'
                      : 'border-elix-gold/20 hover:border-elix-gold/50'
                  }`}
                >
                  <div className="relative h-32 w-full">
                    <Image src={img.url} alt="Existing" fill className="object-cover" />
                  </div>
                  <button
                    onClick={() => handleRemoveExisting(img.url)}
                    className={`absolute top-2 right-2 p-1 rounded-lg transition-colors ${
                      isMarkedForDelete
                        ? 'bg-red-500/80 text-white'
                        : 'bg-elix-green/80 text-elix-gold hover:bg-elix-green'
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {isMarkedForDelete && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-semibold text-red-400 bg-black/70 px-2 py-1 rounded">
                        Será eliminada
                      </span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* New files preview */}
      {newFiles.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-elix-bone mb-3">Nuevas Imágenes</p>
          <div className="grid grid-cols-2 gap-3">
            {newFiles.map((file, idx) => (
              <div
                key={`${file.name}-${idx}`}
                className="relative rounded-lg overflow-hidden border-2 border-elix-gold/50 bg-elix-green/20"
              >
                <div className="relative h-32 w-full">
                  <Image
                    src={URL.createObjectURL(file)}
                    alt={`New: ${file.name}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-1">
                  <p className="text-xs text-elix-gold truncate">{file.name}</p>
                </div>
                <button
                  onClick={() => handleRemoveNew(idx)}
                  className="absolute top-2 right-2 p-1 rounded-lg bg-red-500/80 text-white hover:bg-red-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload area - shown if there are remaining slots */}
      {remainingSlots > 0 && (
        <div>
          <label
            className={`flex items-center justify-center gap-3 p-8 rounded-lg border-2 border-dashed transition-colors cursor-pointer ${
              disabled
                ? 'opacity-50 cursor-not-allowed bg-elix-green/10 border-elix-gold/10'
                : 'border-elix-gold/30 bg-elix-green/20 hover:border-elix-gold/50 hover:bg-elix-green/30'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileSelect}
              disabled={disabled}
              className="hidden"
            />
            <div className="text-center">
              <Upload className="w-6 h-6 text-elix-gold/60 mx-auto mb-2" />
              <p className="text-sm font-medium text-elix-bone">
                {remainingSlots === 1 ? '1 imagen' : `${remainingSlots} imágenes`} disponible
              </p>
              <p className="text-xs text-elix-bone/50">JPG, PNG o WebP (máx 5MB cada una)</p>
            </div>
          </label>
        </div>
      )}

      {/* Summary */}
      <div className="text-xs text-elix-bone/60">
        <p>
          Total: {currentImageCount}/{maxImages} imágenes
          {existingToDelete.length > 0 && ` (${existingToDelete.length} para eliminar)`}
        </p>
      </div>
    </div>
  )
}
