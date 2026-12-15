import AddNote from '@/components/custom/AddNote'
import Navbar from '@/components/custom/Navbar';
import Notes from '@/components/custom/Notes'
import useNotes from '@/hooks/useNotes';
import React, { useEffect } from 'react'

const Home = () => {
 useNotes()
 

  return (
    <div>
      <Navbar/>
      <AddNote/>
      <Notes/>
    </div>
  )
}

export default Home