import { createSlice } from '@reduxjs/toolkit'


export const noteSlice = createSlice({
  name: 'note',

  initialState: {
    notes: [],
    loading: false,
    error: null
  },
  reducers: {

    setNotes: (state, action) => {
      state.notes = action.payload
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    deleteNote: (state, action) => {
      state.notes = state.notes.filter(
        (note) => note._id !== action.payload
      )
    },
    addNote: (state, action) => {
      state.notes.unshift(action.payload)
    },
    updateNote: (state, action) => {
      const index = state.notes.findIndex(
        (note) => note._id === action.payload._id
      )

      if (index !== -1) {
        state.notes[index] = action.payload
      }
    },

  }
})

export const { setNotes, setError, setLoading, deleteNote, addNote, updateNote } = noteSlice.actions


export default noteSlice.reducer