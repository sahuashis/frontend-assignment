
import React from "react";
import Card from "./Card";
import Banner from "./Banner";
import ContactSection from "./ContactSection";
import Cardbrand from "./Cardbrand";
import Inovationbanner from "./Inovationbanner";

export const NeonRail: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <div className={`absolute ${className}`}>
    {/* Vertical neon line */}
    <div className="w-[12px] h-full bg-gradient-to-b from-pink-500 via-purple-500 to-orange-500 rounded-full relative">
      {/* Glow layer */}
      <div className="absolute inset-0 blur-md bg-gradient-to-b from-pink-500 via-purple-500 to-orange-500 rounded-full" />
    </div>
  </div>
);

export const NeonRailHorizontal: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <div className={`absolute ${className}`}>
    {/* Horizontal neon line */}
    <div className="h-[12px] w-full bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 rounded-full relative">
      {/* Glow layer */}
      <div className="absolute inset-0 blur-md bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 rounded-full" />
    </div>
  </div>
);





const NeonRailCurve: React.FC<{
  orientation?: "left" | "right";
  className?: string;
}> = ({ orientation = "left", className = "" }) => {
  return (
    <div
      className={`absolute ${className} w-[120px] h-[120px] rounded-full overflow-hidden`}
    >
      {/* Vertical bar */}
      <div
        className={`absolute ${
          orientation === "left" ? "left-0" : "right-0"
        } top-0 h-full w-12 
        bg-gradient-to-b from-pink-500 via-purple-500 to-orange-500 
        rounded-full blur-sm`}
      />

      {/* Horizontal bar */}
      <div
        className={`absolute bottom-0 ${
          orientation === "left" ? "left-0" : "right-0"
        } h-12 w-full 
        bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 
        rounded-full blur-sm`}
      />
    </div>
  );
};





const LogoTile: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="h-32  w-full md:w-full rounded-2xl bg-zinc-900/90 border border-zinc-800 grid place-items-center shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
    <div className="text-zinc-200 text-xl md:text-2xl font-semibold tracking-wide">
      {children}
    </div>
  </div>
);

const GlassCard: React.FC<{
  title: string;
  subtitle: string;
  body: string;
}> = ({ title, subtitle, body }) => (
  <div className="relative mx-auto max-w-3xl rounded-3xl p-8 md:p-12 border border-white/10 bg-white/10 backdrop-blur-xl shadow-2xl">
    <h3 className="text-white text-2xl md:text-3xl font-semibold text-center">
      {title}
    </h3>
    <p className="text-white/90 text-lg md:text-xl text-center mt-1">
      {subtitle}
    </p>
    <p className="text-zinc-200/80 text-sm md:text-base text-center mt-4 leading-6">
      {body}
    </p>
    <div className="mt-8 flex justify-center">
      <button className="px-4 py-2 rounded-xl bg-white text-zinc-900 text-sm font-medium hover:bg-zinc-100 transition">
        About Brand
      </button>
    </div>
  </div>
);

const PurpleBlobBackdrop: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <div className={"relative " + className}>
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(60% 60% at 70% 30%, rgba(124,58,237,0.55) 0%, rgba(124,58,237,0) 60%)," +
          "radial-gradient(40% 40% at 35% 70%, rgba(59,130,246,0.55) 0%, rgba(59,130,246,0) 60%)," +
          "radial-gradient(25% 25% at 90% 80%, rgba(236,72,153,0.6) 0%, rgba(236,72,153,0) 60%)",
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-r from-indigo-700/40 via-purple-700/40 to-fuchsia-700/40" />
    <div className="relative" />
  </div>
);

export default function LuminescentLanding() {
  return (
    <div className="min-h-screen w-full bg-black text-zinc-300 overflow-x-hidden">
      {/* Top Section */}
      <section className="relative max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-28">
        {/* Left neon rail */}
        <NeonRail className="left-8 top-0 bottom-0" />
        <div className="absolute left-0 top-10 hidden md:block"></div>

        {/* Divider line behind logos */}
        <div className="absolute left-0 top-10 bottom-0 hidden md:block">
          <div className="w-px h-full bg-white/10" />
        </div>

        <div className="flex flex-col justify-end ml-12">
          <div className=" space-y-4 flex  text-start">
            <p className="text-4xl md:text-[55px] flex flex-col  justify-start  text-zinc-200">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmodsectetur adipiscing elit.
              <span className="text-zinc-500">
                 Sed do eiusmod tempor incididunt ut labore et Lorem ipsum dolor sit amet.
              </span>
            </p>
          </div>

          <div className="mt-10 flex justify-around  gap-5 ">
            <LogoTile>▦</LogoTile>
            <LogoTile>ïdylle</LogoTile>
            <LogoTile>Ｍ</LogoTile>
            <LogoTile>ïdylle</LogoTile>
          </div>
        </div>
      </section>
     
      {/* Center Hero with Glass Card */}
      <section className="relative">
        <div className="relative h-[520px] md:h-[560px] overflow-hidden">
          <PurpleBlobBackdrop className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-700/50 via-indigo-700/40 to-fuchsia-700/40" />
          <div className="absolute inset-0 grid place-items-center px-6">
            <GlassCard
              title="Our Journey Towards"
              subtitle="Innovation and Excellence"
              body="Brand is an advanced luminescent materials company, leveraging principles of cutting-edge chemistry to deliver solutions, not just products."
            />
          </div>
        </div>
      </section>
       <section className=" relative m-5  py-5  ">
 
      </section>


      {/* Bottom content */}
    <section className="relative">
  <div className="bg-black text-white min-h-screen flex flex-col px-4 sm:px-6 py-10">
    {/* Heading */}
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mb-10 sm:mb-16 leading-snug">
      Advanced Materials and <br className="hidden sm:block" /> Integrative Solutions
    </h2>

    <div className="space-y-16 w-full">
      {/* Section 1 */}
      <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-evenly gap-6 md:gap-12">
        {/* Logo */}
        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <img src="/idely.png" alt="idylle" className="h-14 sm:h-18" />
        </div>

        {/* Content */}
        <div className="max-w-lg space-y-3 text-center md:text-left">
          <h3 className="text-xl sm:text-2xl font-medium">
            Securing every physical product for counterfeit protection
          </h3>
          <p className="text-gray-300 text-sm sm:text-base">
            Reyal™ makes it easy for brand owners and governments to effectively
            identify counterfeits, secure revenues and preserve brand integrity.
          </p>
          <div className="flex justify-center md:justify-start">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 sm:px-6 py-2 sm:py-3 rounded-md font-medium transition">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-evenly gap-6 md:gap-12">
        {/* Logo */}
        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <img src="/idely.png" alt="idylle" className="h-14 sm:h-18" />
        </div>

        {/* Content */}
        <div className="max-w-lg space-y-3 text-center md:text-left">
          <h3 className="text-xl sm:text-2xl font-medium">
            Securing every physical product for counterfeit protection
          </h3>
          <p className="text-gray-300 text-sm sm:text-base">
            Reyal™ makes it easy for brand owners and governments to effectively
            identify counterfeits, secure revenues and preserve brand integrity.
          </p>
          <div className="flex justify-center md:justify-start">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 sm:px-6 py-2 sm:py-3 rounded-md font-medium transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Decorative neon rail */}
  <NeonRail className="right-4 top-0 bottom-0 h-[800px] hidden md:block" />
</section>


      {/* Banner */}
      <Banner />
      {/* card */}
      <section className=" relative">
        <Card />
        
        <NeonRail className="right-15  top-0  bottom-0 h-full hidden md:block" />
      </section>
      <section>
        <Inovationbanner/>
      </section>
      <section className=" relative ">
        <Cardbrand />

        <NeonRail className="left-15  top-0  bottom-0 h-full hidden md:block" />
      </section>

      {/* ?contact */}
      <ContactSection />
    </div>
  );
}
