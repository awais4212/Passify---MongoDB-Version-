import React from 'react'

const About = () => {
  return (
    <>
      <div className="fixed inset-0 -z-10 w-full h-full [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
      
      <div className="min-h-screen flex items-center justify-center p-3 sm:p-4 py-16 sm:py-20">
        <div className="w-full max-w-5xl">
          
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3'>
              About Passify
            </h1>
            <p className='text-blue-200 text-base sm:text-lg px-4'>Password Management for the Forgetful</p>
          </div>

          <div className="grid gap-6 sm:gap-8">
            
            {/* Main About Card */}
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-6 sm:p-8 md:p-10">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 mb-4 sm:mb-6">
                <span className="text-4xl sm:text-5xl">🐠</span>
                <h2 className='text-2xl sm:text-3xl font-bold text-white text-center sm:text-left'>Got Goldfish Memory?</h2>
              </div>
              
              <div className="text-blue-100 space-y-3 sm:space-y-4 leading-relaxed text-base sm:text-lg">
                <p>
                  Welcome to <span className="text-white font-semibold">Passify</span> – the password manager designed specifically for those of us blessed with goldfish-level memory! 🐟
                </p>
                <p>
                  Let's face it: if you can't remember what you had for breakfast, how are you supposed to remember that your Amazon password is different from your Netflix password, which is different from your bank password? Spoiler alert: you're not supposed to!
                </p>
                <p>
                  We created Passify because we understand the struggle. That moment of panic when you see "Incorrect Password" for the 5th time. The password reset emails flooding your inbox. The sticky notes with passwords written on them (we see you 👀).
                </p>
                <p className="text-white font-medium text-lg sm:text-xl">
                  Your memory may be three seconds long, but your passwords will be safe forever.
                </p>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              
              {/* Card 1 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6 hover:bg-opacity-15 transition-all duration-300">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🔐</div>
                <h3 className='text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3'>Secure Storage</h3>
                <p className='text-blue-200 text-xs sm:text-sm leading-relaxed'>
                  Your passwords are encrypted and stored safely. Even if you forget them, we haven't!
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6 hover:bg-opacity-15 transition-all duration-300">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">⚡</div>
                <h3 className='text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3'>Quick Access</h3>
                <p className='text-blue-200 text-xs sm:text-sm leading-relaxed'>
                  No more "Forgot Password?" clicks. Access all your credentials in one place, instantly.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6 hover:bg-opacity-15 transition-all duration-300 sm:col-span-2 md:col-span-1">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🎯</div>
                <h3 className='text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3'>Simple & Easy</h3>
                <p className='text-blue-200 text-xs sm:text-sm leading-relaxed'>
                  So simple, even a goldfish could use it. Okay, maybe not, but you definitely can!
                </p>
              </div>

            </div>

            {/* Mission Statement */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-opacity-20 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-30 p-6 sm:p-8 md:p-10">
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4 text-center'>Our Mission</h2>
              <p className='text-blue-100 text-center leading-relaxed text-base sm:text-lg max-w-3xl mx-auto'>
                To make password management so effortless that you'll never have to do the "walk of shame" to your email inbox for yet another password reset. We're here to remember what you can't, so you can focus on the important things in life – like remembering where you put your phone 30 seconds ago.
              </p>
            </div>

            {/* Fun Stats */}
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6 text-center">
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">∞</div>
                <p className='text-blue-200 text-xs sm:text-sm'>Passwords You Can Forget</p>
              </div>

              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6 text-center">
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">3sec</div>
                <p className='text-blue-200 text-xs sm:text-sm'>Average Goldfish Memory</p>
              </div>

              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6 text-center sm:col-span-2 md:col-span-1">
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">0</div>
                <p className='text-blue-200 text-xs sm:text-sm'>Password Resets Needed</p>
              </div>

            </div>

            {/* Final Note */}
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-5 sm:p-6 text-center">
              <p className='text-blue-200 italic text-sm sm:text-base px-2'>
                "Remember: It's not that you have a bad memory. You just have too many passwords. Let Passify handle the remembering." 🐠💙
              </p>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default About