import { useState } from 'react'
import './App.css'
import Nav from './Components/Nav.jsx'
import Card from './Components/Card.jsx'
import Carrousel from './Components/Carrousel.jsx'
import Footer from './Components/Footer.jsx'

function App() {

  return (
    <div className='Main'>
      <Nav/>
      <div className='Banner'>
        <Card/>
        <Carrousel />
      </div>
      <div className='Footer'>
        <Footer />
      </div>
    </div>
  )
}

export default App
