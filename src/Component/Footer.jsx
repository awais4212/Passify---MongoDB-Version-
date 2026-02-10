import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-slate-900 bg-opacity-90 backdrop-blur-md text-white border-t border-white border-opacity-10'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {/* Brand Section */}
          <div>
            <h2 className='text-2xl font-bold mb-3 flex items-center gap-2'>
              🔐 Passify
            </h2>
            <p className='text-blue-200 text-sm leading-relaxed'>
              Your trusted password manager for secure and convenient password storage. Keep your digital life safe and organized.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='text-lg font-semibold mb-3'>Quick Links</h3>
            <ul className='space-y-2'>
              <li>
                <a href='#' className='text-blue-200 hover:text-white transition-colors duration-200 text-sm'>
                  Home
                </a>
              </li>
              <li>
                <a href='#' className='text-blue-200 hover:text-white transition-colors duration-200 text-sm'>
                  About Us
                </a>
              </li>
              <li>
                <a href='#' className='text-blue-200 hover:text-white transition-colors duration-200 text-sm'>
                  Contact
                </a>
              </li>
              <li>
                <a href='#' className='text-blue-200 hover:text-white transition-colors duration-200 text-sm'>
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className='text-lg font-semibold mb-3'>Contact Us</h3>
            <ul className='space-y-2 text-sm text-blue-200'>
              <li className='flex items-center gap-2'>
                <span>📧</span>
                <a href='mailto:support@passify.com' className='hover:text-white transition-colors duration-200'>
                  support@passify.com
                </a>
              </li>
              <li className='flex items-center gap-2'>
                <span>📱</span>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className='flex items-center gap-2'>
                <span>📍</span>
                <span>Bahria Town Karachi, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='border-t border-white border-opacity-10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4'>
          <p className='text-blue-200 text-sm'>
            © 2026 Passify. All rights reserved.
          </p>
          
          {/* Social Links */}
          <div className='flex gap-4'>
            <a href='https://www.facebook.com/share/1KFRXZpxZ6/' className='w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-200 border border-white border-opacity-20'>
              <span className='text-sm'>f</span>
            </a>
            <a href='https://www.linkedin.com/in/syed-mohammed-awais-hashmi-823b56284?utm_source=share_via&utm_content=profile&utm_medium=member_android' className='w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-200 border border-white border-opacity-20'>
              <span className='text-sm'>in</span>
            </a>
            <a href='https://github.com/awais4212' target='_blank' rel='noopener noreferrer' className='w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-200 border border-white border-opacity-20'>
              <svg className='w-4 h-4 fill-current' viewBox='0 0 24 24'>
                <path d='M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z'/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer