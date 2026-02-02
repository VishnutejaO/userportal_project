import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full bg-linear-to-l from-indigo-600 to-purple-700 shadow-lg">
      <div className="flex items-center justify-between py-4 px-4 md:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2 hover:scale-105 transition-transform">
          👥 UserPortal
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 lg:gap-8">
          <Link to="/" className="text-lg font-semibold text-white hover:text-white/80 transition-colors duration-200">
            Home
          </Link>
          <Link to="/add-user" className="text-lg font-semibold text-white hover:text-white/80 transition-colors duration-200">
            Add User
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl focus:outline-none"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-purple-800 border-t border-purple-600">
          <Link to="/" className="block py-3 px-4 text-lg font-semibold text-white hover:bg-purple-700 transition-colors duration-200">
            Home
          </Link>
          <Link to="/add-user" className="block py-3 px-4 text-lg font-semibold text-white hover:bg-purple-700 transition-colors duration-200">
            Add User
          </Link>
        </div>
      )}
    </nav>
  )
}
