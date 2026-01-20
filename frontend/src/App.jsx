import Navbar from './Navbar'
import Footer from './Footer'
import { Route, Routes } from "react-router-dom"
import Homepage from './pages/Homepage'


function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path='/' element={<Homepage />} />
    </Routes>
    <Footer />
    </>
  )
}

export default App
