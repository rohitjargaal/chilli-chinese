import React from 'react'
import { Link } from 'react-router-dom'

function Left() {
  return (
    <div className='left-comp'> 
      <h1><i className="fa-solid fa-user-tie" style={{color:"#fca311"}} /><Link to="">Admin</Link></h1>
      <Link to="create"><div className="element"><h4><i className="fa-solid fa-plus"></i>Add Product</h4></div></Link>
      <Link to="product"><div className="element"><h4><i className="fa-solid fa-border-all"></i>All Product</h4></div></Link>
      <Link to="order"><div className="element"><h4><i className="fa-solid fa-cart-shopping"></i>Order</h4></div></Link>
      <Link to="setting"><div className="element"><h4><i className="fa-solid fa-gear"></i>Setting</h4></div></Link>
    </div>
  )
}

export default Left
