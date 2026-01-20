import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, Outlet, useNavigate } from "react-router-dom"
import {backendapi} from "../Api"

function AllProduct() {
  const [dishes, setdishes] = useState([]);
  const navigate = useNavigate()
  useEffect(() => {
    axios.get(`${backendapi}/admin/alldish`,{withCredentials:true}).then((res) => {
      console.log(res)
      setdishes(res.data.dishes)
    })
  }, [])

  return (
    <div className='all-product-page'>
      <h1>Total Items : {dishes.length}</h1>
      <div className="card-con">
        {dishes.map((dish) => {
          return (
            <Link to={`${dish._id}`} style={{textDecoration:"none",color:"#000"}} key={dish._id}>
              <div className="card">
                <img src={dish.image} />
                <h4>{dish.name}</h4>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default AllProduct
