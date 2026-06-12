import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import StatsSection from '../components/StatsSection'
import Features from '../components/Features'
import Footer from '../components/Footer'
import Pricing from '../components/Pricing'
import GlobalNetwork from '../components/GlobalNetwork'
import Testimonials from '../components/Teatimonial'

function Home() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <StatsSection/>
      <Features/>
      <Pricing/>
      <GlobalNetwork/>
      <Testimonials/>
      <Footer/>
    </>
  )
}

export default Home
