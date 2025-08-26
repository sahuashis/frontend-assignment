import React from "react";

const Card = () => {
  const cards = [
    {
      title: "Synthesis",
      conclusation:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod teer ",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      gradient: "from-gray-500/30 via-purple-700/40 to-pink-600/30",
    },
    {
      title: "Formulations",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      conclusation:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod teer ",
      gradient: "from-orange-500/40 via-red-600/30 to-black/10",
    },
    {
      title: "Diverse Materials",
      conclusation:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod teer ",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      gradient: "from-green-400/30 via-blue-500/30 to-yellow-600/40",
    },
    {
      title: "Manipulation of Light",
      conclusation:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod teer ",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      gradient: "from-pink-600/30 via-purple-700/40 to-violet-600/30",
    },
  ];

  return (
    <>
      {/* Main Split Layout */}
      <section className="bg-black text-white py-16 px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-[80%_20%] gap-10">
          {/* LEFT SIDE - 80% (All Content, Centered Vertically) */}
          <div className="flex flex-col justify-center">
            {/* Heading */}
            <div className="flex flex-col md:flex-row justify-start items-start md:items-center mb-12 gap-6">
              <h2 className="text-3xl md:text-4xl font-bold leading-snug">
                Whats New At Brands
              </h2>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 justify-center p-4">
              {cards.map((card, i) => (
                <div
                  key={i}
                  className="relative w-[320px] h-[320px] md:w-[450px] md:h-[450px] 
        rounded-3xl bg-zinc-900 border border-zinc-800 shadow-lg 
        overflow-hidden p-6 flex flex-col justify-center items-center text-center"
                >
                  {/* Gradient Background */}
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${card.gradient} opacity-50 blur-2xl`}
                  ></div>

                  {/* Content */}
                  <div className="relative flex flex-col space-y-4 text-start">
                    <h3 className="text-xl md:text-2xl font-semibold">
                      {card.title}
                    </h3>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed line-clamp-4">
                      {card.text}
                    </p>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed line-clamp-2">
                      {card.conclusation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - 20% (Gap) */}
          <div className="hidden md:block"></div>
        </div>
      </section>

      

     
    </>
  );
};

export default Card;
