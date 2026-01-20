import axios from 'axios'
import React from 'react'
import { backendapi } from "../Api.jsx"
import { useState } from 'react'
import { useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")
  function loginhandle(e) {
    e.preventDefault()
    axios.post(`${backendapi}/admin/login`, { email, password }, { withCredentials: true })
      .then((res) => {
        console.log(res)
        if(res.data.success){
          navigate("/dashboard");
        }
      })
      .catch((err) => {
        console.log(err)
      })
  }
  return (
    <div className='login-page'>
      <video autoPlay loop muted>
        <source src='./media/video/vid1.mp4' />
      </video>
      <form onSubmit={loginhandle}>
        <h1>Login in Admin Panel</h1>
        <div className="input-con flex flex-col mt-3">
          <label>Email</label>
          <input type="text" placeholder='Enter your email' onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="input-con flex flex-col mt-3">
          <label>Password</label>
          <input type="password" placeholder='Enter your password' onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button className='w-max'>LogIn</button>
      </form>
    </div>
  )
}

export default Login
