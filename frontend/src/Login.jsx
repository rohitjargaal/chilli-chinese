import React from 'react'

function Login() {
  return (
    <div className='loginpage'>
      <form>
        <h1>Sign in <span style={{color:"#c1121f"}}>Chilli Chinese</span></h1>
        <div className="input-con">
          <label>Email</label>
          <input type="text" placeholder='Enter your email' />
        </div>
        <div className="input-con">
          <label>Password</label>
          <input type="password" placeholder='Enter your password' />
        </div>
        <div className="input-con">
          <label style={{textAlign:"center"}}><a href="/register" style={{textDecoration:"none",color:"black"}}>Create an Account</a></label>
        </div>
        <button>Sign In</button>
      </form>
    </div>
  )
}

export default Login
