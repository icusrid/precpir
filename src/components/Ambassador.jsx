import React from 'react'
import BrandAmbImg from '../assets/brand-amb.png'

function Spark({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  )
}

function Star({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

export default function Ambassador() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-blue-600 rounded-2xl overflow-hidden relative">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Text content */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-10">
            <h2 className="text-white font-black text-3xl md:text-4xl leading-tight mb-4">
              Become our Brand Ambassador
            </h2>
            <p className="text-blue-100 text-sm leading-relaxed mb-7">
              Join our team of passionate ambassadors and help students achieve their academic goals. Earn exclusive rewards, build leadership skills, and make a real difference in your community.
            </p>
            <button className="bg-yellow-400 text-gray-900 font-bold text-sm px-6 py-2.5 rounded-lg hover:bg-yellow-300 transition-colors w-fit flex items-center gap-1 shadow">
              Start →
            </button>
          </div>

          {/* Right – brand ambassador photo */}
          <div className="relative hidden md:flex items-end justify-center overflow-hidden min-h-[300px]">
            <Spark className="absolute top-6 right-10 w-8 h-8 text-yellow-300 rotate-12 z-10" />
            <Spark className="absolute top-20 right-28 w-5 h-5 text-yellow-200 -rotate-6 z-10" />
            <Star className="absolute top-8 right-36 w-5 h-5 text-yellow-400 z-10" />
            <Star className="absolute bottom-20 right-10 w-4 h-4 text-yellow-300 z-10" />
            <img
              src={BrandAmbImg}
              alt="Prepcir brand ambassador"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Background decorative circle */}
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-blue-500/30 translate-x-20 translate-y-20 pointer-events-none" />
      </div>
    </section>
  )
}
