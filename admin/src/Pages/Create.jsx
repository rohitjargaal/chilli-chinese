import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { backendapi } from "../Api"

function Create() {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [image, setImage] = useState(null)
  const [half, setHalf] = useState("")
  const [isVegetarian, setIsVegeterian] = useState("")
  const [full, setFull] = useState("")
  const navigate = useNavigate()

  function createHandle(e) {
    e.preventDefault()
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("image", image);
    formData.append("isVegetarian", isVegetarian);
    formData.append("half", half);
    formData.append("full", full);
    axios.post(`${backendapi}/admin/createdish`, formData, { withCredentials: true })
      .then((res) => {
        console.log(res)
        if (res.data.success) {
          navigate("/dashboard/product")
        }
      }).catch((err) => {
        console.log(err)
      })
  }

  return (
    <div className='create-page'>
      <form onSubmit={createHandle}>
        <h1>Create a New Dish</h1>
        <div className="input-con ">
          <label >Dish Name</label>
          <input type="text" placeholder='Enter your dish name' onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="input-con ">
          <label >Description</label>
          <textarea type="text" rows={10} placeholder='Enter your description' onChange={(e) => setDescription(e.target.value)} className="textarea" />
        </div>
        <div className="input-con ">
          <label >Category</label>
          <select onChange={(e) => setCategory(e.target.value)} style={{ padding: "10px" }}>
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
          <label>IsVegeterian</label>
          <select onChange={(e) => setIsVegeterian(e.target.value)} style={{ padding: "10px" }}>
            <option value="">-- Choose a Category --</option>
            <option value="Vegetarian">Vegeterian</option>
            <option value="nonVegetarian">Non - Vegeterian</option>
          </select>
        </div>
        <div className="input-con ">
          <label >Image</label>
          <input type="file" className='image' onChange={(e) => setImage(e.target.files[0])} />
        </div>
        <div className="input-con ">
          <label >Price</label>
          <div className="one-line">
            <input type="number" placeholder='enter the half price' onChange={(e) => setHalf(e.target.value)} />
            <input type="number" placeholder='enter the full price' onChange={(e) => setFull(e.target.value)} />
          </div>
        </div>
        <div className="input-con ">
          <button>Create Dish</button>
        </div>
      </form>
    </div>
  )
}

export default Create
