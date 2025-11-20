import React, { useRef } from "react";
import img1 from "../assets/images/2.jfif";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

const ScrollableGrid2 = () => {
  const items = Array.from({ length: 27 }, (_, i) => ({
    id: i + 1,
    name: `Item ${i + 1}`,
    image: img1,
  }));

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -width : width,
        behavior: "smooth",
      });
    }
  };

  const chunkedItems = [];
  for (let i = 0; i < items.length; i += 9) {
    chunkedItems.push(items.slice(i, i + 9));
  }

  return (
    <div className="p-4 md:p-6 flex flex-col items-center bg-gradient-to-b from-gray-50 to-white min-h-[90vh]">
      {/* Header */}
      <div className="flex items-center justify-between w-full mb-6 px-2 md:px-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-800 tracking-wide">
          International Hit
        </h2>
        <div className="flex gap-2 sm:gap-3">
          <button
            onClick={() => scroll("left")}
            className="p-2 sm:p-3 bg-white rounded-full shadow hover:shadow-xl transition-transform transform hover:scale-105"
          >
            <ChevronLeftIcon className="w-5 sm:w-6 h-5 sm:h-6 text-gray-700" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 sm:p-3 bg-white rounded-full shadow hover:shadow-xl transition-transform transform hover:scale-105"
          >
            <ChevronRightIcon className="w-5 sm:w-6 h-5 sm:h-6 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Scrollable 3x3 grids */}
      <div
        ref={scrollRef}
        className="overflow-x-auto w-full max-w-[95vw] h-[70vh] md:h-[75vh] scroll-smooth snap-x snap-mandatory flex gap-4 sm:gap-6 pb-2"
      >
        {chunkedItems.map((chunk, idx) => (
          <div
            key={idx}
            className="grid grid-rows-3 grid-cols-3 gap-4 sm:gap-6 min-w-[90vw] md:min-w-[85vw] h-full flex-shrink-0 snap-start"
          >
            {chunk.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center bg-white p-2 sm:p-3 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 group cursor-pointer relative overflow-hidden"
              >
                <div className="w-full h-24 sm:h-28 md:h-32 overflow-hidden rounded-lg relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Glow overlay */}
                  <div className="absolute top-0 left-[-75%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent blur-lg animate-sweep pointer-events-none"></div>
                </div>
                <p className="mt-2 sm:mt-3 text-center text-xs sm:text-sm md:text-base font-semibold text-gray-700">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Custom animation */}
      <style jsx>{`
        @keyframes sweep {
          0% { left: -75%; }
          100% { left: 100%; }
        }
        .animate-sweep {
          animation: sweep 2s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ScrollableGrid2;