import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Schools from './components/Schools'
import ExamTypes from './components/ExamTypes'
import Community from './components/Community'
import Publishing from './components/Publishing'
import MobileApp from './components/MobileApp'
import Ambassador from './components/Ambassador'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Schools />
        <ExamTypes />
        <Community />
        <Publishing />
        <MobileApp />
        <Ambassador />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
