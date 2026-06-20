import React from 'react'
import JambImg   from '../assets/jamb.png'
import NabtebImg from '../assets/nabteb.png'
import NecoImg   from '../assets/neco.png'
import Afro1Img      from '../assets/afro-1.png'
import EmotionalImg  from '../assets/emotional.png'
import YoungAfroImg  from '../assets/young-afro.png'

const AVATARS = [Afro1Img, EmotionalImg, YoungAfroImg]

const exams = [
  {
    id: 'waec',
    name: 'WAEC',
    attempts: '500+',
    img: null,
    cardBg: 'bg-white',
    border: 'border border-gray-200',
    logoBg: 'bg-purple-700',
    logoBorder: 'border-[5px] border-yellow-300',
    logoInnerRing: 'border-2 border-yellow-400/50',
    logoTextCls: 'text-yellow-300',
    metaCls: 'text-gray-400',
    nameCls: 'text-gray-900',
    subCls: 'text-gray-500',
    attemptCls: 'text-gray-500',
    avatarBorder: 'border-white',
    btnCls: 'bg-yellow-400 text-gray-900 hover:bg-yellow-500',
  },
  {
    id: 'jamb',
    name: 'JAMB',
    attempts: '800+',
    img: JambImg,
    cardBg: 'bg-green-600',
    border: '',
    logoBg: 'bg-green-800',
    logoBorder: 'border-[5px] border-white/30',
    logoInnerRing: 'border-2 border-white/20',
    logoTextCls: 'text-white',
    metaCls: 'text-green-200',
    nameCls: 'text-white',
    subCls: 'text-green-100',
    attemptCls: 'text-green-100',
    avatarBorder: 'border-green-600',
    btnCls: 'bg-white text-green-700 hover:bg-green-50',
  },
  {
    id: 'nabteb',
    name: 'NABTEB',
    attempts: '500+',
    img: NabtebImg,
    cardBg: 'bg-violet-700',
    border: '',
    logoBg: 'bg-violet-900',
    logoBorder: 'border-[5px] border-white/30',
    logoInnerRing: 'border-2 border-white/20',
    logoTextCls: 'text-white',
    metaCls: 'text-violet-300',
    nameCls: 'text-white',
    subCls: 'text-violet-200',
    attemptCls: 'text-violet-200',
    avatarBorder: 'border-violet-700',
    btnCls: 'bg-white text-violet-700 hover:bg-violet-50',
  },
  {
    id: 'neco',
    name: 'NECO',
    attempts: '500+',
    img: NecoImg,
    cardBg: 'bg-emerald-700',
    border: '',
    logoBg: 'bg-emerald-900',
    logoBorder: 'border-[5px] border-white/30',
    logoInnerRing: 'border-2 border-white/20',
    logoTextCls: 'text-white',
    metaCls: 'text-emerald-300',
    nameCls: 'text-white',
    subCls: 'text-emerald-100',
    attemptCls: 'text-emerald-100',
    avatarBorder: 'border-emerald-700',
    btnCls: 'bg-white text-emerald-700 hover:bg-emerald-50',
  },
]

function AvatarStack({ borderCls }) {
  return (
    <div className="flex -space-x-2">
      {AVATARS.map((src, i) => (
        <div
          key={i}
          className={`w-7 h-7 rounded-full border-2 ${borderCls} overflow-hidden flex-shrink-0`}
        >
          <img src={src} alt="" className="w-full h-full object-cover object-top" />
        </div>
      ))}
    </div>
  )
}

function ExamCard({ exam }) {
  return (
    <div
      className={`${exam.cardBg} ${exam.border} rounded-2xl p-5 shadow-sm hover:shadow-lg transition-shadow cursor-pointer`}
    >
      <div className="flex items-start gap-5">
        {/* Logo circle */}
        <div
          className={`w-24 h-24 rounded-full ${exam.logoBg} ${exam.logoBorder} flex-shrink-0 overflow-hidden relative`}
        >
          {exam.img ? (
            <img src={exam.img} alt={`${exam.name} logo`} className="w-full h-full object-cover" />
          ) : (
            <>
              <div className={`absolute inset-2 rounded-full border ${exam.logoInnerRing}`} />
              <span className={`absolute inset-0 flex items-center justify-center font-black text-base ${exam.logoTextCls}`}>
                {exam.name}
              </span>
            </>
          )}
        </div>

        {/* Text block */}
        <div className="flex-1 min-w-0 pt-1">
          <p className={`text-xs font-medium mb-1 ${exam.metaCls}`}>Get Access 2010–2025</p>
          <h3 className={`text-3xl font-black leading-none tracking-tight ${exam.nameCls}`}>
            {exam.name}
          </h3>
          <p className={`text-sm font-bold tracking-widest mt-1 ${exam.subCls}`}>
            QUESTIONS &amp; SOLUTIONS
          </p>
        </div>
      </div>

      {/* Bottom row – avatars + count + button */}
      <div className="flex items-center justify-between mt-5">
        <div className="flex items-center gap-2">
          <AvatarStack borderCls={exam.avatarBorder} />
          <span className={`text-xs font-semibold ${exam.attemptCls}`}>
            {exam.attempts} attempted
          </span>
        </div>

        <button
          className={`text-xs font-bold px-4 py-1.5 rounded-lg flex items-center gap-1 transition-colors ${exam.btnCls}`}
        >
          Start <span className="text-sm">→</span>
        </button>
      </div>
    </div>
  )
}

export default function ExamTypes() {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-10">
        Explore Exam Types
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {exams.map(exam => (
          <ExamCard key={exam.id} exam={exam} />
        ))}
      </div>
    </section>
  )
}
