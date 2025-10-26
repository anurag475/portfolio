import React from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './section/Home.jsx'
import About from './section/About.jsx'
import Skills from './section/Skills.jsx'
import Projects from './section/Projects.jsx'
import Experince from './section/Experince.jsx'
import Testimonials from './section/Testimonials.jsx'
import Contact from './section/Contact.jsx'
import Footer from './section/Footer.jsx'
import ParticlesBackground from './components/ParticlesBackground.jsx'
import CustomCursor from './components/CustomCursor.jsx'
const App = () => {
  return (
    <div className='relative gradient text-white'>
      <ParticlesBackground />
      <CustomCursor />
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />  
      <Experince />
      <Testimonials />
      <Contact />
      <Footer />

      
      



    </div>
  )
}

export default App

