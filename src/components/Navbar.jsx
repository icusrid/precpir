import React, { useState } from 'react'

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
)

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const navLinks = ['Home', 'Courses', 'About', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="#" className="text-blue-600 font-extrabold text-xl tracking-tight">Prepcir</a>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-gray-600">
          {navLinks.map(link => (
            <a key={link} href="#" className="hover:text-blue-600 transition-colors">{link}</a>
          ))}
          <a href="#" className="hover:text-blue-600 transition-colors">Become an Ambassador</a>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button className="bg-blue-600 text-white text-sm font-semibold px-4 py-1.5 rounded hover:bg-blue-700 transition-colors">
            Sign up
          </button>
          <button className="border border-gray-300 text-gray-700 text-sm font-semibold px-4 py-1.5 rounded hover:bg-gray-50 transition-colors">
            Login
          </button>
        </div>

        <button className="lg:hidden p-2 text-gray-600" onClick={() => setOpen(v => !v)}>
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t bg-white px-4 py-4 flex flex-col gap-3 text-sm font-medium text-gray-600">
          {navLinks.map(link => (
            <a key={link} href="#" className="py-1">{link}</a>
          ))}
          <a href="#" className="py-1">Become an Ambassador</a>
          <div className="flex gap-3 pt-2">
            <button className="bg-blue-600 text-white px-5 py-2 rounded font-semibold">Sign up</button>
            <button className="border border-gray-300 text-gray-700 px-5 py-2 rounded font-semibold">Login</button>
          </div>
        </div>
      )}
    </header>
  )
}
