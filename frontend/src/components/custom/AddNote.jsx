
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import api from '@/api/axios'
import { useDispatch } from 'react-redux'
import {toast} from "@/components/ui/toast"
import { addNote } from '@/redux/slices/noteSlice'

const AddNote = () => {
  const [content, setContent] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = async(e) => {
    e.preventDefault()

    try{
      const res = await api.post("/notes",{content})
      if(res.status === 201){
         dispatch(addNote(res.data.note))
         toast.add({description:"Note added successfully."})
      }
    }catch(error){
      console.log(error)
       toast.add({description:error.response?.data?.message})
    }
    setContent('')
  }

  return (
    <div className="w-full  max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4 my-5">

        <div className="grid gap-2">
          <Label htmlFor="content">Note Content</Label>

          <Textarea
            id="content"
            name="content"
            placeholder="Write your note here..."
            
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
            required
          />
        </div>

        <Button type="submit" className="w-full">
          Add Note
        </Button>

      </form>
    </div>
  )
}

export default AddNote
