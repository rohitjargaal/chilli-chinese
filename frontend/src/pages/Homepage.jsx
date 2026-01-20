import React, { useEffect, useState } from 'react'
import axios from "axios"
import { backendapi } from '../Api'

function Homepage() {

  const [dishes, setDishes] = useState([])

  useEffect(() => {
    axios.get(`${backendapi}/admin/alldish`)
      .then((res) => {
        console.log(res)
        setDishes(res.data.dishes)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])

  return (
    <div className='homepage'>
      <div className="header">
        <h1>From our wok to your soul.</h1>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nemo, ipsam eligendi eum nihil suscipit quam asperiores inventore sequi mollitia aperiam error ex officiis dicta? Fugiat commodi laboriosam odio temporibus cupiditate.
          Excepturi sunt itaque repudiandae, dignissimos minima ea? Vel assumenda excepturi nulla quos dolore dolorum deserunt. Adipisci earum voluptates exercitationem id et laudantium suscipit repellat, labore autem omnis, aliquid, tempore voluptatem?
          Ea nemo,  eum itaque perferendis. Voluptas ad tenetur asperiores qui tempore laudantium eum obcaecati suscipit dolore. Accusantium tempora voluptas saepe tenetur, pariatur animi ipsum quisquam magnam? </p>
        <button>Order Now</button>
      </div>
      <h1>Choose a Category</h1>
     
    </div>
  )
}

export default Homepage
