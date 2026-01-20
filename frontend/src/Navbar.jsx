import React from 'react'

function Navbar() {
  return (
    <nav>
      <img src="/images/logo.png"/>
      <ul>
        <li>
          <a href="/search" >
            <i className="fa-solid fa-magnifying-glass"></i>
            <h4>Search</h4>
          </a>
        </li>
        <li>
          <a href="" >
            <i className="fa-solid fa-cart-shopping"></i>
            <h4>Cart</h4>
          </a>
        </li>
        <li>
          <a href="/login" >
            <i className="fa-solid fa-right-to-bracket"></i>
            <h4>Sign in</h4>
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
