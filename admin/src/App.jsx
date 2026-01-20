import { Routes, Route, useLocation, Navigate } from "react-router-dom"
import Login from './Pages/Login'
import Dashboard from "./Pages/Dashboard"
import Create from "./Pages/Create"
import AllProduct from "./Pages/AllProduct"
import Order from "./Pages/Order"
import Setting from "./Pages/Setting"
import ViewProd from "./Pages/ViewProd"
import EditProd from "./Pages/EditProd"

function App() {


  return (
    <div className="content-con">
      <Routes>
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path='/' element={<Navigate to="/login" replace />} />
        <Route path='/dashboard' element={<Dashboard />}>
          <Route index element={<h2>Dashboard Overview</h2>} />
          <Route path="create" element={<Create />} />
          <Route path="product" element={<AllProduct />} />
          <Route path="product/:id" element={<ViewProd />} />
          <Route path="product/:id/edit" element={<EditProd />} />
          <Route path="order" element={<Order />} />
          <Route path="setting" element={<Setting />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
