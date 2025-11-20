import React, { useRef, useState, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

const categories = [
  { name: "Poker", icon: "🎲" },
  { name: "Sports", icon: "⚽" },
  { name: "TV", icon: "📺" },
  { name: "Hot", icon: "🔥" },
  { name: "Music", icon: "🎵" },
  { name: "Movies", icon: "🎬" },
  { name: "News", icon: "📰" },
  { name: "Gaming", icon: "🎮" },
  // Duplicate for scrolling demo
  { name: "Poker", icon: "🎲" },
  { name: "Sports", icon: "⚽" },
  { name: "TV", icon: "📺" },
  { name: "Hot", icon: "🔥" },
  { name: "Music", icon: "🎵" },
  { name: "Movies", icon: "🎬" },
  { name: "News", icon: "📰" },
  { name: "Gaming", icon: "🎮" },
];

const CategoryScroller = () => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  useEffect(() => {
    updateScrollButtons();
    const handleResize = () => updateScrollButtons();
    window.addEventListener("resize", handleResize);
    scrollRef.current?.addEventListener("scroll", updateScrollButtons);
    return () => {
      window.removeEventListener("resize", handleResize);
      scrollRef.current?.removeEventListener("scroll", updateScrollButtons);
    };
  }, []);

  const scroll = (direction) => {
    scrollRef.current?.scrollBy({
      left: direction * 200,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full flex items-center">
      {/* Left scroll button */}
      {canScrollLeft && (
        <button
          onClick={() => scroll(-1)}
          className="absolute left-1 z-10 bg-white/80 text-gray-800 rounded-full p-2 shadow hover:bg-white transition"
        >
          <ChevronLeftIcon className="h-6 w-6" />
        </button>
      )}

      {/* Scroll container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto scrollbar-hide space-x-4 px-2 py-3 scroll-smooth"
      >
        {categories.map((cat, index) => (
          <div
            key={index}
            className="category-item
              flex flex-col items-center justify-center 
              min-w-[80px] sm:min-w-[100px] md:min-w-[120px] lg:min-w-[140px]
              p-3 sm:p-4 md:p-5
              bg-gray-100 rounded-xl hover:bg-gray-200 transition cursor-pointer
              shadow-sm hover:shadow-md
            "
          >
            <div className="text-3xl md:text-4xl lg:text-5xl">{cat.icon}</div>
            <span className="category-name text-sm sm:text-base md:text-lg mt-1 font-medium">
              {cat.name}
            </span>
          </div>
        ))}
      </div>

      {/* Right scroll button */}
      {canScrollRight && (
        <button
          onClick={() => scroll(1)}
          className="absolute right-1 z-10 bg-white/80 text-gray-800 rounded-full p-2 shadow hover:bg-white transition"
        >
          <ChevronRightIcon className="h-6 w-6" />
        </button>
      )}

      {/* Custom scrollbar hiding */}
      <style>
        {`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>
    </div>
  );
};

export default CategoryScroller;