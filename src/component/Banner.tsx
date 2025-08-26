import React from 'react'

const Banner = () => {
  return (
<div className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/baground.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Centered Text */}
      <div className="relative z-10 flex items-center justify-center h-full px-6">
        <h1 className="text-3xl md:text-5xl font-semibold text-center text-white max-w-4xl leading-snug">
          Revolutionizing luminescence to power the next generation of technology
        </h1>
      </div>
    </div>
      )
}

export default Banner