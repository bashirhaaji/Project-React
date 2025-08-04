import { useState } from 'react'

import './index.css'
import './App.css'
import Navbar from './Components/Navbar'
import { Headers } from './Components/Headers'
import { Hero } from './Components/Hero'
import { About } from './Components/About'
import { FeaturedDishes } from './Components/FeaturedDishes'
import { Testimonials } from './Components/Testimonials'
import { Contact } from './Components/Contact'
import { Footer } from './Components/Footer'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>

    {/* <Navbar/> */}
    <Headers />
    <Hero />
    <About />
    <FeaturedDishes />
    <Testimonials />
    <Contact />
    <Footer />

   
    </>
  )
}

export default App
