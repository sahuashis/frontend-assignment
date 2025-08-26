const Inovationbanner = () => {
  return (
    <section className="relative bg-black text-white py-24 px-6 md:px-16 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-16 items-center max-w-7xl mx-auto relative z-10">
        {/* Left Content */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Sustainability at the <br /> Heart of Innovation
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <button className="px-8 py-3 bg-white text-black font-medium rounded-full shadow-lg hover:bg-gray-200 transition">
            Get into Details
          </button>
        </div>

        {/* Right Side with Animated Silver Bubbles */}
        <div className="relative flex items-center justify-center min-h-[400px]">
          {/* Bubble 1 */}
          <div className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-gray-100 via-gray-400 to-gray-700 opacity-80 shadow-2xl animate-bounce-slow"></div>

          {/* Bubble 2 */}
          <div className="absolute top-10 right-12 w-20 h-20 rounded-full bg-gradient-to-br from-gray-200 via-gray-500 to-gray-800 opacity-70 shadow-xl animate-float-slow"></div>

          {/* Bubble 3 */}
          <div className="absolute bottom-10 right-20 w-16 h-16 rounded-full bg-gradient-to-br from-gray-300 via-gray-600 to-gray-900 opacity-60 shadow-lg animate-float-slower"></div>

          {/* Bubble 4 */}
          <div className="absolute top-1/3 left-12 w-24 h-24 rounded-full bg-gradient-to-br from-gray-100 via-gray-400 to-gray-700 opacity-75 shadow-xl animate-bounce-slower"></div>
        </div>
      </div>

      {/* Custom animations */}
      <style >{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 6s ease-in-out infinite;
        }

        @keyframes bounce-slower {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-30px) scale(1.1); }
        }
        .animate-bounce-slower {
          animation: bounce-slower 9s ease-in-out infinite;
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-15px) translateX(12px); }
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }

        @keyframes float-slower {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-25px) translateX(-15px); }
        }
        .animate-float-slower {
          animation: float-slower 12s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}

export default Inovationbanner
