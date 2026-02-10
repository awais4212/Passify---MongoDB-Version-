import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <>
      <div className="fixed inset-0 -z-10 w-full h-full [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
      
      <div className="min-h-screen flex items-center justify-center p-3 sm:p-4 py-16 sm:py-20">
        <div className="w-full max-w-4xl">
          
          {/* Header */}
          <div className="text-center mb-8 sm:mb-10">
            <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3'>
              Get In Touch
            </h1>
            <p className='text-blue-200 text-base sm:text-lg px-4'>We'd love to hear from you. Send us a message!</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            
            {/* Contact Form */}
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-6 sm:p-8">
              <h2 className='text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6'>Send Message</h2>
              
              <form onSubmit={handleSubmit} className='flex flex-col gap-4 sm:gap-5'>
                
                {/* Name Input */}
                <div className='flex flex-col gap-2'>
                  <label className='text-white font-medium text-sm'>Your Name</label>
                  <input 
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder='Hashmi'
                    className='bg-white bg-opacity-20 backdrop-blur-sm text-white placeholder-blue-200 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm sm:text-base'
                    required
                  />
                </div>

                {/* Email Input */}
                <div className='flex flex-col gap-2'>
                  <label className='text-white font-medium text-sm'>Email Address</label>
                  <input 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='Hashmi@example.com'
                    className='bg-white bg-opacity-20 backdrop-blur-sm text-white placeholder-blue-200 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm sm:text-base'
                    required
                  />
                </div>

                {/* Subject Input */}
                <div className='flex flex-col gap-2'>
                  <label className='text-white font-medium text-sm'>Subject</label>
                  <input 
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder='How can we help?'
                    className='bg-white bg-opacity-20 backdrop-blur-sm text-white placeholder-blue-200 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm sm:text-base'
                    required
                  />
                </div>

                {/* Message Textarea */}
                <div className='flex flex-col gap-2'>
                  <label className='text-white font-medium text-sm'>Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder='Tell us what you need...'
                    rows="5"
                    className='bg-white bg-opacity-20 backdrop-blur-sm text-white placeholder-blue-200 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 resize-none text-sm sm:text-base'
                    required
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit"
                  className='bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-center gap-2 mt-2 text-sm sm:text-base'
                >
                  <span>📧</span>
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="flex flex-col gap-4 sm:gap-6">
              
              {/* Contact Card */}
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6">
                <h3 className='text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2'>
                  📍 Our Location
                </h3>
                <p className='text-blue-200 leading-relaxed text-sm sm:text-base'>
                  Main Jinnah Avenue<br />
                  Precinct-1, Dominion Business Centre 2<br />
                  Bahria Town Karachi, Pakistan
                </p>
              </div>

              {/* Email Card */}
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6">
                <h3 className='text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2'>
                  📧 Email Us
                </h3>
                <a href='mailto:support@passify.com' className='text-blue-200 hover:text-white transition-colors text-sm sm:text-base break-all'>
                  support@passify.com
                </a>
                <br />
                <a href='mailto:info@passify.com' className='text-blue-200 hover:text-white transition-colors text-sm sm:text-base break-all'>
                  info@passify.com
                </a>
              </div>

              {/* Phone Card */}
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6">
                <h3 className='text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2'>
                  📱 Call Us
                </h3>
                <p className='text-blue-200 text-sm sm:text-base'>
                  Support: +1 (555) 123-4567<br />
                  Sales: +1 (555) 987-6543
                </p>
              </div>

              {/* Business Hours Card */}
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6">
                <h3 className='text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2'>
                  🕐 Business Hours
                </h3>
                <p className='text-blue-200 text-sm sm:text-base'>
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: 10:00 AM - 4:00 PM<br />
                  Sunday: Closed
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact