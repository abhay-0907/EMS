import React from 'react'
import { Link } from 'react-router'


const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden font-[poppinsRegular] pt-16">
      {/* Hero Content */}
      <div className="px-4 relative z-10">
        <div className="max-w-3xl flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Every <span className='text-blue-700 italic'>Event.</span> <br /> One <span className='text-blue-700 italic'>Platform.</span>  
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Professional event management platform for creating, managing, and experiencing amazing events.
          </p>
          <div className="flex items-center justify-center sm:justify-start sm:flex-row gap-4">
            <button className="text-white py-2 px-4 text-md font-black rounded-md bg-blue-700 hover:bg-blue-800 transition-colors shadow-lg hover:shadow-xl">
              <Link to="/events">Browse Events</Link>
            </button>
            <button className="px-4 py-2 text-md font-black rounded-md hover:bg-blue-700 hover:text-white transition-all border border-gray-300 shadow-md hover:shadow-lg">
              <Link to="/createevent">Create Event</Link>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
