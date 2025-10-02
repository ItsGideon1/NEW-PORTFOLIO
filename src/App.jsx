import React from 'react'
import './App.css'
import About from './components/About'
import Navbar from './components/Navbar'
import Hero  from './components/Hero'
import Services from  './components/Services'
import Projects from './components/Projects'
import Contact from './components/Contacts'
import Footer from './components/Footer'

function App() {

  return (
    <div>
        <Navbar/>
        <Hero/>
        <About/>
        <Services/>
        <Projects/>
        <Contact/>
        <Footer/>
    </div>
  )
}

export default App