import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className='bg-slate-900 bg-opacity-80 backdrop-blur-md shadow-lg relative'>
      {/* Neon Dual Color Border */}
      <div className='absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-pulse'></div>
      <div className='absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 blur-sm'></div>
      
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          {/* Logo */}
          <Link to="/">
            <div className='flex-shrink-0'>
              <h1 className='text-xl sm:text-2xl font-bold text-white tracking-tight hover:text-blue-300 transition-colors cursor-pointer flex items-center gap-2'>
                🔐 Passify
              </h1>
            </div>
          </Link>
          
          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className='md:hidden text-blue-200 hover:text-white focus:outline-none'
          >
            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              {isMenuOpen ? (
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
              ) : (
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
              )}
            </svg>
          </button>

          {/* Desktop Navigation Links */}
          <ul className='hidden md:flex gap-8'>
            <Link to="/">
              <li className='text-blue-200 font-medium hover:text-white transition-all duration-200 cursor-pointer relative group'>
                Home
                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(96,165,250,0.5)]'></span>
              </li>
            </Link>
            <Link to="/about">
              <li className='text-blue-200 font-medium hover:text-white transition-all duration-200 cursor-pointer relative group'>
                About
                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(96,165,250,0.5)]'></span>
              </li>
            </Link>
            <Link to="/contact">
              <li className='text-blue-200 font-medium hover:text-white transition-all duration-200 cursor-pointer relative group'>
                Contact
                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(96,165,250,0.5)]'></span>
              </li>
            </Link>
          </ul>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className='md:hidden pb-4'>
            <ul className='flex flex-col gap-4'>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                <li className='text-blue-200 font-medium hover:text-white transition-all duration-200 cursor-pointer py-2 border-l-2 border-transparent hover:border-purple-500 pl-3'>
                  Home
                </li>
              </Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)}>
                <li className='text-blue-200 font-medium hover:text-white transition-all duration-200 cursor-pointer py-2 border-l-2 border-transparent hover:border-purple-500 pl-3'>
                  About
                </li>
              </Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                <li className='text-blue-200 font-medium hover:text-white transition-all duration-200 cursor-pointer py-2 border-l-2 border-transparent hover:border-purple-500 pl-3'>
                  Contact
                </li>
              </Link>
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar