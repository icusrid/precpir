import React from 'react'
import StudentImg from '../assets/student-say.png'

const miniReviews = [
  {
    title: 'Design Interaction course',
    user: 'Amaka O.',
    avatar: 'AO',
    avatarBg: 'bg-pink-500',
    text: 'The platform has been incredible for my preparation. Questions are well-curated and match actual exam patterns perfectly.',
    likes: 24,
    comments: 8,
  },
  {
    title: 'Design Interaction course',
    user: 'Chukwudi E.',
    avatar: 'CE',
    avatarBg: 'bg-blue-500',
    text: 'Practicing on Prepcir helped me understand exam formats better. I felt confident walking into the hall. Got my desired score!',
    likes: 31,
    comments: 12,
  },
]

export default function Testimonials() {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-10">
        What Our Students Say
      </h2>

      {/* Featured testimonial */}
      <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="md:col-span-2 p-8 md:p-10 flex flex-col justify-center">
            {/* Quote mark */}
            <svg className="w-10 h-10 text-blue-100 mb-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
            </svg>
            <blockquote className="text-gray-700 text-lg md:text-xl leading-relaxed font-medium mb-5">
              "I've written JAMB twice, but after practicing on Prepcir, I was able to pass my JAMB exam and get into the uni and course of my choice. Never dreamt studying could be this fun and rewarding!"
            </blockquote>
            <footer className="text-gray-500 text-sm font-semibold">
              — James &nbsp;·&nbsp; JAMB Student
            </footer>
            {/* Star rating */}
            <div className="flex gap-1 mt-3">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
          </div>

          {/* Student photo */}
          <div className="hidden md:flex items-end justify-center overflow-hidden bg-orange-50">
            <img
              src={StudentImg}
              alt="James – JAMB student"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-gray-400 font-medium mt-8 mb-6">more review from our User</p>

      {/* Mini review cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {miniReviews.map((review, i) => (
          <div key={i} className="border border-gray-200 rounded-xl p-5 hover:shadow-sm transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-9 h-9 rounded-full ${review.avatarBg} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white text-xs font-bold">{review.avatar}</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{review.title}</p>
                <p className="text-xs text-gray-400">{review.user}</p>
              </div>
              <div className="ml-auto flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{review.text}</p>
            <div className="flex gap-5 mt-4 text-xs text-gray-400">
              <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                {review.likes}
              </button>
              <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                {review.comments}
              </button>
              <button className="flex items-center gap-1 hover:text-green-500 transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
