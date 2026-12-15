
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { LogOut, Loader2, StickyNote } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'

import { toast } from '@/components/ui/toast'
import api from '@/api/axios'
import { setUserData } from '@/redux/slices/userSlice'


const Navbar = () => {
  const dispatch = useDispatch()

  const {userData} = useSelector((state)=>state.user)

  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    try {
      setLoading(true)

      const response = await api.get('/auth/logout')

      if (response.status === 200) {
        dispatch(setUserData(null))
        toast.add({ description: 'Logged out successfully.' })
        
      }

    } catch (error) {
      console.error(error)

      toast.add({
        description: error.response?.data?.message || 'Logout failed.'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <nav className="w-full border-b bg-background">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
         
        >
          <StickyNote className="h-6 w-6" />
          <h1 className="text-xl font-bold">Welcome, {userData?.name}</h1>
        </div>

        {/* Logout */}
        <Button
          variant="destructive"
          size="sm"
          onClick={handleLogout}
          disabled={loading}
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <LogOut className="h-4 w-4 mr-2" />
          )}

          {loading ? 'Logging out...' : 'Logout'}
        </Button>

      </div>
    </nav>
  )
}

export default Navbar
