import React from 'react'

import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Navbar from './components/Navbar'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/service" element={<Service/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      
    </div>
  )
}

export default App