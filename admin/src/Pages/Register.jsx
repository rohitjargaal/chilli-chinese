import axios from 'axios'
import React, { useState } from 'react'

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")

  function registerhandle(e) {
    e.preventDefault();
    axios.post("http://localhost:9000/admin/register", { username, email, password })
      .then((res) => {
        console.log(res)
      })
      .catch((err) => {
        console.log(err)
      })

  }
  return (
    <div className='register-page'>
      <video autoPlay loop muted>
        <source src='./media/video/vid1.mp4' />
      </video>
      <form onSubmit={registerhandle}>
        <h1>Register in Admin Panel</h1>
        <div className="input-con">
          <label htmlFor="">Username</label>
          <input type="text" placeholder='Enter your username' onChange={(e) => { setUsername(e.target.value) }} />
        </div>
        <div className="input-con">
          <label htmlFor="">Email</label>
          <input type="text" placeholder='Enter your email' onChange={(e) => { setEmail(e.target.value) }} />
        </div>
        <div className="input-con">
          <label htmlFor="">Password</label>
          <input type="text" placeholder='Enter your password' onChange={(e) => { setPassword(e.target.value) }} />
        </div>
        <button className='w-max'>Register</button>
      </form>
    </div>
  )
}

export default Register
