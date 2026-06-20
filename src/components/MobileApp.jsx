import React from 'react'
import MobileAppImg from '../assets/mobile-app.png'

function AppleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 20.5v-17c0-.83.94-1.3 1.6-.8l14 8.5c.6.36.6 1.24 0 1.6L4.6 21.3c-.66.5-1.6.03-1.6-.8z" />
    </svg>
  )
}

/* static QR-like pattern via SVG */
function QrCode() {
  return (
    <svg viewBox="0 0 21 21" className="w-full h-full" fill="none">
      {/* top-left finder */}
      <rect x="0" y="0" width="7" height="7" rx="1" fill="#111" />
      <rect x="1" y="1" width="5" height="5" fill="white" />
      <rect x="2" y="2" width="3" height="3" fill="#111" />
      {/* top-right finder */}
      <rect x="14" y="0" width="7" height="7" rx="1" fill="#111" />
      <rect x="15" y="1" width="5" height="5" fill="white" />
      <rect x="16" y="2" width="3" height="3" fill="#111" />
      {/* bottom-left finder */}
      <rect x="0" y="14" width="7" height="7" rx="1" fill="#111" />
      <rect x="1" y="15" width="5" height="5" fill="white" />
      <rect x="2" y="16" width="3" height="3" fill="#111" />
      {/* timing */}
      <rect x="8" y="6" width="1" height="1" fill="#111" />
      <rect x="10" y="6" width="1" height="1" fill="#111" />
      <rect x="12" y="6" width="1" height="1" fill="#111" />
      <rect x="6" y="8" width="1" height="1" fill="#111" />
      <rect x="6" y="10" width="1" height="1" fill="#111" />
      <rect x="6" y="12" width="1" height="1" fill="#111" />
      {/* data */}
      <rect x="8" y="8" width="2" height="2" fill="#111" />
      <rect x="11" y="8" width="1" height="1" fill="#111" />
      <rect x="13" y="8" width="2" height="2" fill="#111" />
      <rect x="16" y="8" width="2" height="2" fill="#111" />
      <rect x="8" y="11" width="3" height="1" fill="#111" />
      <rect x="12" y="11" width="2" height="1" fill="#111" />
      <rect x="16" y="11" width="1" height="1" fill="#111" />
      <rect x="8" y="13" width="1" height="2" fill="#111" />
      <rect x="10" y="14" width="2" height="1" fill="#111" />
      <rect x="13" y="13" width="1" height="1" fill="#111" />
      <rect x="15" y="13" width="2" height="2" fill="#111" />
      <rect x="18" y="14" width="1" height="1" fill="#111" />
      <rect x="13" y="16" width="1" height="2" fill="#111" />
      <rect x="16" y="16" width="2" height="1" fill="#111" />
      <rect x="19" y="16" width="1" height="2" fill="#111" />
    </svg>
  )
}

function PhoneMockup({ offset = false }) {
  return (
    <div className={`w-36 md:w-40 bg-gray-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col ${offset ? 'mt-8' : ''}`} style={{ height: '17rem' }}>
      {/* Notch */}
      <div className="flex justify-center pt-2 pb-1">
        <div className="w-14 h-3.5 bg-black rounded-full" />
      </div>
      {/* Screen */}
      <div className="flex-1 mx-1.5 mb-1.5 rounded-2xl bg-blue-600 overflow-hidden flex flex-col">
        {/* Status bar */}
        <div className="flex justify-between items-center px-3 pt-2 pb-1">
          <span className="text-white text-xs font-bold">9:41</span>
          <div className="flex gap-1 items-center">
            <div className="w-3 h-1.5 bg-white/60 rounded-sm" />
            <div className="w-1 h-1 bg-white/60 rounded-full" />
          </div>
        </div>
        {/* App content placeholder */}
        <div className="flex-1 px-2 py-2 flex flex-col gap-2">
          <div className="h-3 bg-white/30 rounded w-3/4" />
          <div className="h-8 bg-white/20 rounded-lg" />
          <div className="h-8 bg-white/20 rounded-lg" />
          <div className="h-8 bg-white/20 rounded-lg" />
          <div className="h-3 bg-white/30 rounded w-1/2 mt-1" />
        </div>
        <div className="px-2 pb-2">
          <div className="h-7 bg-yellow-400 rounded-lg flex items-center justify-center">
            <span className="text-gray-900 font-bold text-xs">Prepcir</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MobileApp() {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
        Download Prepcil Mobile App
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Phone mockups */}
        <div className="flex justify-center">
          <img
            src={MobileAppImg}
            alt="Prepcil mobile app"
            className="w-full max-w-sm object-contain drop-shadow-2xl"
          />
        </div>

        {/* Feature list + store links */}
        <div>
          <div className="flex gap-4 mb-7">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Insights That Drive Success</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Get a clear picture of your progress. Know what content data is tailored to reveal strengths, weaknesses, and exactly what to focus on next before exam day.
              </p>
            </div>
          </div>

          <div className="flex gap-4 mb-8">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Smart Practice, Real Results</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Choose from tons of past questions tailored to each exam type, year, and subject. Practice smarter, not harder, with questions that match your exam requirements.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button className="bg-black text-white px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-gray-800 transition-colors">
              <AppleIcon />
              <div className="text-left">
                <div className="text-xs opacity-60 leading-none">Download on the</div>
                <div className="text-sm font-semibold leading-tight">App Store</div>
              </div>
            </button>

            <button className="bg-black text-white px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-gray-800 transition-colors">
              <PlayIcon />
              <div className="text-left">
                <div className="text-xs opacity-60 leading-none">Get it on</div>
                <div className="text-sm font-semibold leading-tight">Google Play</div>
              </div>
            </button>

            <div className="w-14 h-14 bg-white border border-gray-200 rounded-lg p-1">
              <QrCode />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
