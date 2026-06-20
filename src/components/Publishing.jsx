import React from 'react'
import PublishingImg from '../assets/precpir-publishing.png'

export default function Publishing() {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-10">
        Prepcir Publishing
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left – headline text */}
        <div>
          <h3 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
            Get your Past Exam Questions &amp; Solutions Hard Copy
          </h3>
        </div>

        {/* Right – book image */}
        <div className="relative flex justify-center">
          <div className="w-full max-w-sm relative">
            <img
              src={PublishingImg}
              alt="Prepcir past exam questions hard copy"
              className="w-full rounded-2xl shadow-2xl object-cover"
            />

            {/* Nationwide badge */}
            <div className="absolute -bottom-4 right-0 bg-blue-700 text-white rounded-xl shadow-lg px-5 py-3">
              <p className="text-blue-200 text-xs font-medium">Available Nationwide</p>
              <p className="text-white font-black text-xl mt-0.5">₦5,000</p>
              <button className="text-yellow-300 text-xs font-bold mt-1 flex items-center gap-1 hover:text-yellow-200 transition-colors">
                purchase →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
