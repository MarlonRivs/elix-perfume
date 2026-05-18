'use client'

import { useState, useEffect } from 'react'
import { Plus, X, Loader } from 'lucide-react'

interface TonalityTag {
  id: number
  name: string
  hex_color: string | null
}

interface PyramidNote {
  id?: number
  pyramid_level: 'top' | 'heart' | 'base'
  note_tags_id: number
  sort_order?: number
}

interface PyramidNotesEditorProps {
  initialNotes?: Array<PyramidNote & { tone_tags?: TonalityTag }>
  tonalityTags: TonalityTag[]
  perfumeId: number
  onSave?: (notes: PyramidNote[]) => Promise<boolean>
  disabled?: boolean
}

const LEVELS = [
  { key: 'top', label: 'Top Notes (Notas Superiores)', max: 5 },
  { key: 'heart', label: 'Heart Notes (Notas Corazón)', max: 5 },
  { key: 'base', label: 'Base Notes (Notas Base)', max: 5 },
] as const

export function PyramidNotesEditor({
  initialNotes = [],
  tonalityTags,
  perfumeId,
  onSave,
  disabled = false,
}: PyramidNotesEditorProps) {
  const [notes, setNotes] = useState<PyramidNote[]>(initialNotes)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  )

  // Agrupar notas por nivel
  const notesByLevel = {
    top: notes.filter((n) => n.pyramid_level === 'top'),
    heart: notes.filter((n) => n.pyramid_level === 'heart'),
    base: notes.filter((n) => n.pyramid_level === 'base'),
  }

  const handleAddNote = (level: 'top' | 'heart' | 'base') => {
    // Validar máximo
    if (notesByLevel[level].length >= 5) {
      return
    }

    const newNote: PyramidNote = {
      pyramid_level: level,
      note_tags_id: tonalityTags[0]?.id || 0,
      sort_order: notesByLevel[level].length,
    }

    setNotes([...notes, newNote])
  }

  const handleRemoveNote = (index: number) => {
    setNotes(notes.filter((_, i) => i !== index))
  }

  const handleNoteTagChange = (index: number, note_tags_id: number) => {
    const updated = [...notes]
    updated[index].note_tags_id = note_tags_id
    setNotes(updated)
  }

  const handleSave = async () => {
    if (!onSave) return

    setIsSaving(true)
    setSaveMessage(null)

    try {
      const success = await onSave(notes)
      if (success) {
        setSaveMessage({
          type: 'success',
          text: 'Tonalidades guardadas exitosamente',
        })
        setTimeout(() => setSaveMessage(null), 3000)
      } else {
        setSaveMessage({
          type: 'error',
          text: 'Error al guardar tonalidades',
        })
      }
    } catch (error) {
      setSaveMessage({
        type: 'error',
        text: 'Error al guardar tonalidades',
      })
    } finally {
      setIsSaving(false)
    }
  }

  const getTonalityName = (id: number) => {
    return tonalityTags.find((t) => t.id === id)?.name || 'Seleccionar'
  }

  const getTonalityColor = (id: number) => {
    return tonalityTags.find((t) => t.id === id)?.hex_color || '#cccccc'
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-elix-gold mb-6 pb-3 border-b border-elix-gold/20">
          Tonalidades de la Pirámide
        </h2>
        <p className="text-sm text-elix-bone/70 mb-6">
          Organiza las notas aromáticas en la pirámide. Máximo 5 notas por nivel.
        </p>
      </div>

      {/* Pyramid Levels */}
      {LEVELS.map(({ key, label, max }) => {
        const levelNotes = notesByLevel[key as keyof typeof notesByLevel]
        const isFull = levelNotes.length >= max

        return (
          <div key={key} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-elix-bone">{label}</h3>
              <span className="text-xs font-medium text-elix-bone/60">
                {levelNotes.length}/{max}
              </span>
            </div>

            <div className="space-y-2 bg-elix-green/20 p-4 rounded-lg border border-elix-gold/10">
              {levelNotes.length === 0 ? (
                <p className="text-sm text-elix-bone/50 italic">Sin notas asignadas</p>
              ) : (
                levelNotes.map((note, idx) => {
                  const globalIndex = notes.indexOf(note)
                  const tonalityId = note.note_tags_id
                  const color = getTonalityColor(tonalityId)

                  return (
                    <div
                      key={`${key}-${idx}`}
                      className="flex items-center gap-3 p-2 bg-elix-green/50 rounded border border-elix-gold/20 hover:border-elix-gold/40 transition-colors"
                    >
                      {/* Color indicator */}
                      <div
                        className="w-4 h-4 rounded border border-elix-gold/30 flex-shrink-0"
                        style={{ backgroundColor: color }}
                      />

                      {/* Selector */}
                      <select
                        value={tonalityId}
                        onChange={(e) => handleNoteTagChange(globalIndex, parseInt(e.target.value))}
                        disabled={disabled}
                        className="flex-1 px-3 py-2 text-sm rounded bg-elix-green/70 border border-elix-gold/20 text-elix-bone focus:border-elix-gold focus:outline-none transition-colors disabled:opacity-50"
                      >
                        {tonalityTags.map((tag) => (
                          <option key={tag.id} value={tag.id}>
                            {tag.name}
                          </option>
                        ))}
                      </select>

                      {/* Remove button */}
                      <button
                        onClick={() => handleRemoveNote(globalIndex)}
                        disabled={disabled}
                        className="p-1.5 rounded hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )
                })
              )}

              {/* Add button */}
              <button
                onClick={() => handleAddNote(key as 'top' | 'heart' | 'base')}
                disabled={disabled || isFull}
                className={`w-full py-2 px-3 rounded text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                  disabled || isFull
                    ? 'bg-elix-gold/10 text-elix-bone/50 cursor-not-allowed'
                    : 'bg-elix-gold/20 text-elix-gold hover:bg-elix-gold/30'
                }`}
              >
                <Plus className="w-4 h-4" />
                {isFull ? `Máximo alcanzado (${max})` : 'Agregar Nota'}
              </button>
            </div>
          </div>
        )
      })}

      {/* Messages */}
      {saveMessage && (
        <div
          className={`p-3 rounded-lg text-sm font-medium ${
            saveMessage.type === 'success'
              ? 'bg-green-500/20 border border-green-500/30 text-green-400'
              : 'bg-red-500/20 border border-red-500/30 text-red-400'
          }`}
        >
          {saveMessage.text}
        </div>
      )}

      {/* Save button */}
      {onSave && (
        <button
          onClick={handleSave}
          disabled={disabled || isSaving}
          className="w-full py-3 px-4 rounded-lg bg-elix-gold text-elix-green font-semibold hover:bg-elix-gold/90 disabled:bg-elix-gold/50 transition-colors flex items-center justify-center gap-2"
        >
          {isSaving ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              Guardando...
            </>
          ) : (
            'Guardar Tonalidades'
          )}
        </button>
      )}
    </div>
  )
}
