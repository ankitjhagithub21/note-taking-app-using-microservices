
import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import AuthForm from '@/components/custom/AuthForm'
import api from '@/api/axios'

import { toast } from "@/components/ui/toast"
import { useDispatch } from 'react-redux'
import { setUserData } from '@/redux/slices/userSlice'

const Login = () => {
  const dispatch = useDispatch()
  const [user, setUser] = useState({
    name: '',
    email: '',
    password: ''
  })
    const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target

    setUser((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e, type) => {
    e.preventDefault()

    console.log(type, user)

    // Call login or register API here
    if(type==="login"){
      handleLogin()
    }else{
      handleRegister()
    }
   
  }




  const handleLogin = async () => {
    try {
      setLoading(true);

      const {data} = await api.post("/auth/login",user)

      if(data.success){
        dispatch(setUserData(data.user))
        toast.add({description:data.message || "Login successfull."})
        
      }else{  
        toast.add({description:data.message || "Login failed."})
      }
      

    } catch (error) {
      console.error("Login failed:", error.message);
      toast.add({description:error.response?.data?.message || "Login failed."})
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      setLoading(true);

      const {data} = await api.post("/auth/register",user)

      if(data.success){
        toast.add({description:data.message})
      }else{  
        toast.add({description:data.message})
      }
      

    } catch (error) {
      console.error("Login failed:", error.message);
      toast.add({description:error.response?.data?.message})
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <Tabs defaultValue="login" className="w-[400px]">

        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="register">Register</TabsTrigger>
        </TabsList>

        <TabsContent value="login">
          <AuthForm
            user={user}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            loading={loading}
          />
        </TabsContent>

        <TabsContent value="register">
            <AuthForm
            isRegister
            user={user}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            loading={loading}
          />
        </TabsContent>

      </Tabs>
    </div>
  )
}

export default Login
