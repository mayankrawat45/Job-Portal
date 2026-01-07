import React from 'react'
import Navbar from './shared/Navbar'
import { Outlet } from 'react-router-dom'
import HeroSection from './HeroSection'
import CategoryCrousel from './CategoryCrousel'
import Latesjobs from './Latesjobs'
import Footer from './Footer'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <CategoryCrousel/>
      <Latesjobs/>
      <Footer/>
    </div>
  )
}

export default Home
