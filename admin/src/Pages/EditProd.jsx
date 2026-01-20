import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { backendapi } from '../Api';

function EditProd() {
  const [dish, setDish] = useState({});
  const { id } = useParams();

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [image, setImage] = useState(null)
  const [half, setHalf] = useState("")
  const [isVegetarian, setIsVegeterian] = useState("")
  const [full, setFull] = useState("")
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${backendapi}/admin/alldish/${id}`,{withCredentials:true})
      .then((res) => {
        console.log(res)
        setName(res.data.dish.name);
        setDescription(res.data.dish.description);
        setCategory(res.data.dish.category);
        setImage(res.data.dish.image);
        setHalf(res.data.dish.Price.half);
        setFull(res.data.dish.Price.full);
        setIsVegeterian(res.data.dish.isVegetarian);
      }).catch((err) => {
        console.log(err)
      })
  }, [])

  function updateHandle(e) {
    e.preventDefault()
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("image", image);
    formData.append("isVegetarian", isVegetarian);
    formData.append("half", half);
    formData.append("full", full);

    axios.put(`${backendapi}/admin/alldish/${id}`,{withCredentials:true}, formData)
      .then((res) => {
        console.log(res);
        if (res.data.success) {
          navigate("/dashboard/product")
        }
      })
      .catch((err) => {
        console.log(err)
      })
  }

  return (
    <div className='editprod-page'>
      <form onSubmit={updateHandle} >
        <h1>Create a New Dish</h1>
        <div className="input-con ">
          <label >Dish Name</label>
          <input type="text" onChange={(e) => setName(e.target.value)} value={name} />
        </div>
        <div className="input-con ">
          <label >Description</label>
          <textarea type="text" rows={10} value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="input-con ">
          <label >Category</label>
          <select onChange={(e) => setCategory(e.target.value)} value={category}>
            <option value="">-- Choose a Category --</option>
            <option value="Roll">Roll</option>
            <option value="Noodle">Noodle</option>
            <option value="Rice">Rice</option>
            <option value="Momos">Momos</option>
            <option value="Snack">Snack</option>
            <option value="Soup">Soup</option>
            <option value="Chaap">Chaap</option>
          </select>
        </div>
        <div className="input-con ">
          <label >IsVegeterian</label>
          <select onChange={(e) => setIsVegeterian(e.target.value)} value={isVegetarian}>
            <option value="">-- Choose a Category --</option>
            <option value="Vegetarian">Vegeterian</option>
            <option value="nonVegetarian">Non - Vegeterian</option>
          </select>
        </div>
        <div className="input-con ">
          <label >Image</label>
          <img src={image instanceof File ? URL.createObjectURL(image) : image} style={{ height: "200px", objectFit: "cover", borderRadius: "30px" }} />
          <input type="file" className='image' onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              setImage(file); // Backend ke liye file object save karein
            }
          }} />
        </div>
        <div className="input-con ">
          <label >Price</label>
          <div className="one-line">
            <input type="number" onChange={(e) => setHalf(e.target.value)} value={half} />
            <input type="number" onChange={(e) => setFull(e.target.value)} value={full} />
          </div>
        </div>
        <div className="input-con ">
          <button>Create Dish</button>
        </div>
      </form>
    </div>
  )
}
export default EditProd
