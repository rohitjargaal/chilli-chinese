import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { backendapi } from '../Api';

function ViewProd() {
  const [dish, setDish] = useState({});
  const { id } = useParams();
  console.log(id);
  const navigate = useNavigate();
  useEffect(() => {
    axios.get(`${backendapi}/admin/alldish/${id}`,{withCredentials:true})
      .then((res) => {
        console.log(res)
        setDish(res.data.dish);
      }).catch((err) => {
        console.log(err)
      })
  }, [])
  function edithandle(){
    navigate("edit");
  }

  function deletehandle(){
    axios.delete(`${backendapi}/admin/alldish/${id}`,{withCredentials:true})
    .then((res)=>{
      console.log(res);
      if(res.data.success){
        navigate("/dashboard/product")
      }
    })
    .catch((err)=>{
      console.log(err)
    })
  }
  return (
    <div className='View-prod-page'>
      <img src={dish.image}/>
      <div className="content">
        <h1>{dish.name}</h1>
        <p>{dish.description}</p>
        <h4>Half Price : <span>₹{dish.Price?.half}</span></h4>
        <h4>full Price : <span>₹{dish.Price?.full}</span></h4>
        <p>Is Vegeterain : {dish.isVegetarian === "nonVegetarian"? <i className="fa-solid fa-circle-stop nonveg"></i>:<i className="fa-solid fa-circle-stop veg"></i>} </p>
        <div className="btn-con">
          <button style={{backgroundColor:"#4361ee"}} onClick={edithandle}>Edit</button>
          <button style={{backgroundColor:"red"}} onClick={deletehandle}>Delete</button>
        </div>
      </div>
    </div>
  )
}

export default ViewProd
