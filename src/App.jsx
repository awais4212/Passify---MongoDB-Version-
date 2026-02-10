import React from 'react'
import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import Manager from './Component/Manager'
import {Routes, Route} from "react-router-dom"
import About from './Component/About'
import Contact from './Component/Contact'
import { ToastContainer } from 'react-toastify'


const App = () => {
  return (
    <div>
      <Navbar/>
      <ToastContainer/>

      <Routes>
        <Route path='/' element={<Manager/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>

      <Footer/>
    </div>
  )
}

export default App