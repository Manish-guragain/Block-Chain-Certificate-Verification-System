import React from 'react'
import Navbar from './Landing Components/nav'
import Hero from './Landing Components/hero'
import Features from './Landing Components/features'
import HowItWorks from './Landing Components/HowItWorks'
import Benefits from './Landing Components/Benefits'
import Testimonials from './Landing Components/Testimonials'
import CTA from './Landing Components/CTA'
import Footer from './Landing Components/foot'
import './Landing.css'

const Landing = () => {
  return (
    <div className="landing-page">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Benefits />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}

export default Landing
