import React, { useState } from 'react'
import netflix_logo from '../../assets/netflix-logo.png'
import './login.css'
import { Login, signup } from '../../../firebase'


function login() {
const [name,setname] = useState("")
const [email,setemail] = useState("")
const [password,setpassword] = useState("")
const[signsture,setSignature] = useState("Sign In")

const user_auth =  async (event)=>{
  event.preventDefault()
  if (signsture==="sign In") {
    await Login(email,password)
  }
  else{
    await signup(name,email,password)
  }
}

  return (
    <div className='login'>
       <img src={netflix_logo} alt="" className="netflix-logo"/>
    
      <div className="login-input">
        
        <h1>{signsture}</h1>
        <form>
          {signsture==="Sign up"?
        <input type="text" value={name} onChange={(e)=> setname(e.target.value)} placeholder='Your name'/>:<></>}
        <input type="email" placeholder='Email' value={email} onChange={(e)=>setemail(e.target.value)}/>
        <input type="password" placeholder='Password' value={password} onChange={(e)=>setpassword(e.target.value)}/>
      <button onClick={user_auth} type='submit'>{signsture}</button>
      <div className="form-help">
        <div className="remember">
          <input type="checkbox" />
          <label htmlFor="">Remember me</label>
        </div>
        <p>Need help</p>
      </div>
      </form>
      <div className="form-switch">
        {signsture==="Sign up"?<p>You Have Alredy Account?<span onClick={()=> setSignature("Sign In")}>Sign In Now</span></p>:
        <p>New to Netflix?<span onClick={()=> setSignature("Sign up")}>Sign up Now</span></p>}
        
      </div>
      </div>
    </div>
  )
}

export default login
