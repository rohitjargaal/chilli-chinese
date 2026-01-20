import { useNavigate } from "react-router-dom";
import Left from "../Component/Left"
import Right from "../Component/Right"
import Cookies from "js-cookie"
import { useEffect } from "react"

function Dashboard() {
  const cookie = Cookies.get("token");

  const navigate = useNavigate()
  useEffect(()=>{
    if(!cookie){
      navigate("/login")
    }
  },[])
  
  return (
    <div className='dashboard-page'>
      <Left />
      <Right />
    </div>
  )
}

export default Dashboard
