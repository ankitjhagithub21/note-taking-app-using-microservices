
import Login from "./pages/Login"
import Home from "./pages/Home"
import useAuth from "./hooks/useAuth"


const App = () => {
  const { userData } = useAuth()
  return (
    <div className="p-4">
     {
      userData ? <Home/> : <Login/>
     }
    </div>
  )
}

export default App