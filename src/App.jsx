import React from 'react'
import Navbar from './components/NavBar'
import Hero from './components/Hero'
import LightRays from './components/ui/LightRays'
import About from './components/About'
import ProjectHighlight from './components/ProjectHighlight'
import Testimonial from './components/Testimonial'
import ContactUs from './components/ContactUs'
import AboutUs from './components/AboutUs'


function App() {
  return (
    <main>
      <Navbar/>
      <Hero />
      <About />
      <ProjectHighlight />
      <Testimonial />
      <ContactUs />
      <AboutUs />
    </main>
  )
}

export default App
