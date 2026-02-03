import { useState } from 'react'
import Navbar from './componets/Navbar'
import {Routes,Route} from "react-router-dom"
import Home from './pages/Home'
import Footer from './componets/Footer'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'
import AllProducts from './pages/AllProducts'
import HealthBlog from './pages/HealthBlog'
import Services from './pages/Services'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className="">
  
 <Navbar/>
 <Routes>
  <Route path="/" element={<Home/>} />
    <Route path="/aboutus" element={<AboutUs/>} />
  <Route path="/contactus" element={<ContactUs/>} />
  {/* <Route path="/allproducts" element={<AllProducts/>} /> */}
    <Route path="/services" element={<Services/>} />

  <Route path="/healthblog" element={<HealthBlog/>} />

 </Routes>
 <Footer/>
   </div>
  )
}

export default App
