import { ArrowRight } from "lucide-react";

const ContactSection = () => {
  return (
    <div className="relative w-full min-h-[80vh] sm:min-h-[90vh] md:h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/contact.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl w-full px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Card */}
        <div className="rounded-2xl sm:rounded-3xl bg-white/10 backdrop-blur-xl p-6 sm:p-8 text-white shadow-lg flex flex-col justify-between min-h-[250px] sm:min-h-[300px]">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3 leading-snug sm:leading-snug">
              Have Questions?<br />Let’s Talk!
            </h2>
            <p className="text-xs sm:text-sm text-gray-200 mb-4 sm:mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur.
            </p>
          </div>
          <button className="bg-white text-black px-4 sm:px-5 py-2 sm:py-3 rounded-lg font-medium hover:bg-gray-200 transition self-start text-sm sm:text-base">
            Get Started
          </button>
        </div>

        {/* Right Side - Two Equal Cards */}
        <div className="grid grid-rows-2 gap-4 sm:gap-6">
          <div className="rounded-2xl sm:rounded-3xl bg-white/10 backdrop-blur-xl p-4 sm:p-6 text-white flex items-center justify-between shadow-lg">
            <span className="text-base sm:text-xl font-semibold">Partnerships</span>
            <ArrowRight className="w-5 sm:w-6 h-5 sm:h-6" />
          </div>
          <div className="rounded-2xl sm:rounded-3xl bg-white/10 backdrop-blur-xl p-4 sm:p-6 text-white flex items-center justify-between shadow-lg">
            <span className="text-base sm:text-xl font-semibold">Careers</span>
            <ArrowRight className="w-5 sm:w-6 h-5 sm:h-6" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
