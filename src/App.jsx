import React, { useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import Home from './Pages/Home/Home'
import { Routes,Route, useNavigate } from 'react-router-dom'
import Login from './Pages/Login/login'
import Player from './Pages/Player/player'
import { auth } from '../firebase'
function App() {

  const navigate = useNavigate()

  useEffect(()=>{
    onAuthStateChanged(auth,async(user)=>{
      if (user) {
        console.log("Logged In");
        navigate('/')
      }
      else{
        console.log("Logged Out");
        navigate('/login')
      }
    })
  },[])

  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/player/:id' element={<Player/>}/>
        
      </Routes>
    </div>
  )
}

export default App
