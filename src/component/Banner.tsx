const Banner = () => {
  return (
    <div className="relative w-full h-[20vh] sm:h-[60vh]  overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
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

      {/* Centered Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 md:px-12">
        <h1 className="text-lg sm:text-3xl md:text-5xl font-semibold text-center text-white 
                       max-w-md sm:max-w-2xl md:max-w-4xl leading-snug sm:leading-tight md:leading-snug">
          Revolutionizing luminescence to power the next generation of technology
        </h1>
      </div>
    </div>
  );
};

export default Banner;
