
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Pencil, Trash2, Save, X, Loader2 } from 'lucide-react'
import { useDispatch} from 'react-redux'
import { deleteNote, updateNote } from '@/redux/slices/noteSlice'
import { toast } from "@/components/ui/toast"
import api from '@/api/axios'
import useNotes from '@/hooks/useNotes'

const Notes = () => {

  const { notes, loading, error } = useNotes()
  const dispatch = useDispatch()

  const [editingId, setEditingId] = useState(null)
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  // Delete Note
  const onDelete = async (noteId) => {
    try {
      setDeletingId(noteId)

      const response = await api.delete(`/notes/${noteId}`)

      if (response.status === 200) {
        dispatch(deleteNote(noteId))
        toast.add({ description: "Note deleted successfully." })
      }

    } catch (error) {
      console.error(error)
      toast.add({
        description: error.response?.data?.message || 'Failed to delete note'
      })
    } finally {
      setDeletingId(null)
    }
  }

  // Start Editing
  const onEdit = (note) => {
    setEditingId(note._id)
    setContent(note.content)
  }

  // Cancel Editing
  const onCancel = () => {
    setEditingId(null)
    setContent('')
  }

  // Save Edited Note
  const onSave = async (noteId) => {
    if (!content.trim()) {
      toast.add({ description: 'Note content cannot be empty.' })
      return
    }

    try {
      setSaving(true)

      const response = await api.put(`/notes/${noteId}`, {
        content: content.trim()
      })

      if (response.status === 200) {
        dispatch(updateNote(response.data.note))

        setEditingId(null)
        setContent('')

        toast.add({ description: 'Note updated successfully.' })
      }

    } catch (error) {
      console.error(error)
      toast.add({
        description: error.response?.data?.message || 'Failed to update note'
      })
    } finally {
      setSaving(false)
    }
  }

  // Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <Loader2 className="h-6 w-6 animate-spin" />
        <span className="ml-2">Loading notes...</span>
      </div>
    )
  }

  // Error State
  if (error) {
    return (
      <p className="text-center text-red-500 py-10">
        {error}
      </p>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-3">

      {notes.length === 0 ? (
        <p className="text-center text-muted-foreground py-10">
          No notes found. Add your first note!
        </p>
      ) : (
        notes.map((note) => (
          <Card key={note._id}>
            <CardContent className="flex items-start justify-between gap-4 p-4">

              {/* Edit Mode */}
              {editingId === note._id ? (

                <div className="flex-1 space-y-3">
                  <Textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={4}
                    autoFocus
                    disabled={saving}
                  />

                  <div className="flex items-center gap-2">

                    <Button
                      size="sm"
                      onClick={() => onSave(note._id)}
                      disabled={saving || !content.trim()}
                    >
                      {saving ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : (
                        <Save className="h-4 w-4 mr-2" />
                      )}
                      Save
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={onCancel}
                      disabled={saving}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>

                  </div>
                </div>

              ) : (

                <>
                  {/* Note Content */}
                  <p className="text-sm whitespace-pre-wrap break-words flex-1">
                    {note.content}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 shrink-0">

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => onEdit(note)}
                      title="Edit note"
                      disabled={!!editingId || !!deletingId}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>

                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => onDelete(note._id)}
                      title="Delete note"
                      disabled={!!editingId || !!deletingId}
                    >
                      {deletingId === note._id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </Button>

                  </div>
                </>
              )}

            </CardContent>
          </Card>
        ))
      )}

    </div>
  )
}

export default Notes
