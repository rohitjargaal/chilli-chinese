import React from 'react'

function Register() {
  return (
    <div className='registerpage'>
      <form>
        <h1>Sign Up <span style={{color:"#c1121f"}}>Chilli Chinese</span></h1>
        <div className="input-con">
          <label>Username</label>
          <input type="text" placeholder='Enter your username' />
        </div>
        <div className="input-con">
          <label>Email</label>
          <input type="text" placeholder='Enter your email' />
        </div>
        <div className="input-con">
          <label>Password</label>
          <input type="password" placeholder='Enter your password' />
        </div>
        <div className="input-con">
          <label style={{textAlign:"center"}}><a href="/login" style={{textDecoration:"none",color:"black"}}>Already a Account</a></label>
        </div>
        <button>Sign In</button>
      </form>
    </div>
  )
}

export default Register
