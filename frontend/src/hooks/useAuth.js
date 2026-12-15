
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import api from '@/api/axios'
import { setUserData } from '@/redux/slices/userSlice'

const useAuth = () => {
  const dispatch = useDispatch()
  const { userData } = useSelector((state) => state.user)

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data } = await api.get('/auth/user')

        if (data?.user) {
          dispatch(setUserData(data.user))
        } else {
          dispatch(setUserData(null))
        }
      } catch (error) {
        console.error('Failed to fetch user:', error)
        dispatch(setUserData(null))
      }
    }

    getUser()
  }, [dispatch])

  return { userData }
}

export default useAuth
