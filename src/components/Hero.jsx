import React, { useState, useEffect } from 'react'
import HeroImg from '../assets/hero.png'

const slides = [
  {
    headline: 'Exams Made Easy: Comfortable, Confident and Even Fun.',
    sub: 'Turn practice into progress, progress into results.',
  },
  {
    headline: 'Practice Smarter, Score Higher, Every Time.',
    sub: 'Access 10+ years of past questions for every major exam.',
  },
  {
    headline: 'Join 50,000+ Students Achieving Their Best Results.',
    sub: 'Real exam questions. Real practice. Real confidence.',
  },
  {
    headline: 'Your Exam Success Story Starts Here.',
    sub: 'WAEC, JAMB, NECO, NABTEB – all in one place.',
  },
]

export default function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive(i => (i + 1) % slides.length), 4500)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">

      {/* Card — white bg, rounded corners clip everything inside */}
      <div
        className="relative rounded-2xl overflow-hidden bg-white shadow-sm"
        style={{ minHeight: '420px' }}
      >

        {/* ── Organic blue blob (desktop) ───────────────────────────────── */}
        {/*  SVG viewBox 0 0 100 100 / preserveAspectRatio="none" so it     */}
        {/*  stretches to fill the container at any size.                    */}
        {/*  Path: rounded top-left & bottom-left corners, concave right     */}
        {/*  edge that bows inward ~4 units at mid-height for the blob look. */}
        <svg
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M 0,4 Q 0,0 4,0 L 60,0 C 54,33 54,67 60,100 L 4,100 Q 0,100 0,96 Z"
            fill="#2563EB"
          />
        </svg>

        {/* ── Full blue background (mobile — no blob needed) ────────────── */}
        <div className="md:hidden absolute inset-0 bg-blue-600" />

        {/* ── Left text content ─────────────────────────────────────────── */}
        <div
          className="relative z-10 flex flex-col justify-center
                     px-8 py-12 md:px-12 lg:px-16
                     w-full md:w-[55%]"
          style={{ minHeight: '420px' }}
        >
          <h1
            key={active}
            className="text-white font-extrabold
                       text-3xl md:text-4xl lg:text-[2.6rem]
                       leading-tight mb-3"
          >
            {slides[active].headline}
          </h1>

          <p className="text-blue-100 text-sm md:text-base mb-8 leading-relaxed">
            {slides[active].sub}
          </p>

          <div className="flex flex-wrap gap-3">
            <button className="bg-white text-blue-600 font-bold text-sm px-6 py-2.5 rounded-lg hover:bg-blue-50 transition-colors shadow">
              Get Started
            </button>
            <button className="border-2 border-white/60 text-white font-bold text-sm px-6 py-2.5 rounded-lg hover:bg-white/10 transition-colors">
              Join Community
            </button>
          </div>
        </div>

        {/* ── Right: students PNG (transparent bg) ──────────────────────── */}
        <div className="hidden md:flex absolute right-0 top-0 h-full w-[48%] items-end justify-center">
          <img
            src={HeroImg}
            alt="Students in graduation attire"
            className="h-full w-full object-contain object-bottom"
          />
        </div>
      </div>

      {/* Slide indicator dots */}
      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active ? 'w-6 bg-blue-600' : 'w-2 bg-gray-300'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

    </section>
  )
}
