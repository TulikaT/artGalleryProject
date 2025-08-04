import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import Navbar from './components/Navbar';
import './App.css';

import Paintings from './pages/Paintings';
import Contact from './pages/Contact';
import About from './pages/About';
import { Routes, Route } from 'react-router-dom';
import Footer from './components/Footer';

function App() {
  return (
    <div className="page-container">
    <Navbar />
    <Routes className='routes'>

    <Route path='/' element={<HomePage/>} />
    <Route path='/paintings' element={<Paintings/>} />
    <Route path='/about' element={<About/>} />
    <Route path='/contact' element={<Contact/>} />
    
    </Routes>
    <Footer />
    </div> 
  )
}

export default App
