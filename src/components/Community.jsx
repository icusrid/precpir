import React from 'react'
import JoinCommunityImg from '../assets/join-community.png'

function ArrowRight() {
  return <span className="ml-1">→</span>
}

export default function Community() {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Join our Community</h2>
        <p className="text-gray-500 text-sm mt-2">Get updates about Examinations and features</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Left – community photo */}
        <div className="rounded-2xl overflow-hidden min-h-[320px]">
          <img
            src={JoinCommunityImg}
            alt="Prepcir community event"
            className="w-full h-full object-cover"
            style={{ minHeight: '320px' }}
          />
        </div>

        {/* Right – feature cards */}
        <div className="flex flex-col gap-4">
          <div className="bg-blue-600 rounded-2xl p-6 flex-1">
            <h3 className="text-white font-bold text-lg mb-2">Compete &amp; Achieve</h3>
            <p className="text-blue-100 text-sm leading-relaxed mb-5">
              Join a thriving community of learners. Challenge yourself against your candidates. Share the weekly talent award rankings. Show achievements with fellow candidates.
            </p>
            <button className="bg-white text-blue-700 font-semibold text-sm px-5 py-2 rounded-lg hover:bg-blue-50 transition-colors inline-flex items-center">
              Join Our Community <ArrowRight />
            </button>
          </div>

          <div className="border border-gray-200 rounded-2xl p-6 flex-1">
            <h3 className="text-gray-900 font-bold text-lg mb-2">Smart Practice, Real Results</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              Practice for each type, year, and subject to focus on what matters most. Practice smarter, not harder, with questions that match your exam requirements.
            </p>
            <button className="bg-blue-600 text-white font-semibold text-sm px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center">
              Join Our Community <ArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom banner */}
      <div className="mt-5 border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 text-base mb-1">Smart Practice, Real Results</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Practice smarter, not harder. Filter by exam type, year, and subject to focus on what matters most. Detailed explanations help you understand — not just memorise.
          </p>
        </div>
      </div>
    </section>
  )
}
