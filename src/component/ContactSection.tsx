import React from "react";
import { ArrowRight } from "lucide-react";

const ContactSection = () => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/contact.mp4" // replace with your video file
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Card */}
        <div className="rounded-3xl bg-white/10 backdrop-blur-xl p-8 text-white shadow-lg flex flex-col justify-between min-h-[300px]">
          <div>
            <h2 className="text-3xl font-bold mb-3 leading-snug">
              Have Questions?<br />Let’s Talk!
            </h2>
            <p className="text-sm text-gray-200 mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Lorem ipsum dolor sit amet, consectetur.
            </p>
          </div>
          <button className="bg-white text-black px-5 py-2 rounded-lg font-medium hover:bg-gray-200 transition self-start">
            Get Started
          </button>
        </div>

        {/* Right Side - Two Equal Cards */}
        <div className="grid grid-rows-2 gap-6">
          <div className="rounded-3xl bg-white/10 backdrop-blur-xl p-6 text-white flex items-center justify-between shadow-lg">
            <span className="text-xl font-semibold">Partnerships</span>
            <ArrowRight className="w-6 h-6" />
          </div>
          <div className="rounded-3xl bg-white/10 backdrop-blur-xl p-6 text-white flex items-center justify-between shadow-lg">
            <span className="text-xl font-semibold">Careers</span>
            <ArrowRight className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
