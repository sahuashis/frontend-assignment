import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-black overflow-hidden text-center ">
      {/* Background video */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full max-w-[900px] sm:w-[600px] md:w-[900px] overflow-hidden">
          <video
            className="w-full h-auto object-cover opacity-50 
              [mask-image:radial-gradient(circle,white,transparent)] 
              [mask-repeat:no-repeat] [mask-position:center] [mask-size:100%_100%]"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/GettyImages-1372004493.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Foreground content */}
      <div className="relative z-10 max-w-2xl mx-auto px-2">
        <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white leading-snug sm:leading-tight">
          Future of Advanced <br className="hidden sm:block" /> Materials
        </h1>
        <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-lg text-gray-200 max-w-md sm:max-w-xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et.
        </p>
        <button className="mt-5 sm:mt-8 px-4 sm:px-6 py-2 sm:py-3 bg-white text-black font-medium rounded-full shadow-lg hover:bg-gray-200 transition">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Hero;
