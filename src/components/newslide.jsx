import React, { useEffect, useState } from "react";
import topImage from "../assets/images/1.jfif";
import img1 from "../assets/images/1.jfif";
import img2 from "../assets/images/2.jfif";
import img3 from "../assets/images/3.jfif";
import img4 from "../assets/images/4.jfif";
import img5 from "../assets/images/5.jfif";
import img6 from "../assets/images/6.jfif";

const BoxWithCounterAndSlider = () => {
  const [counter, setCounter] = useState(Array(7).fill(0));
  const [slideIndex, setSlideIndex] = useState(0);

  const sliderImages = [img1, img2, img3, img4, img5, img6];

  // Randomly increment the counter
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) =>
        prev.map((num) => (Math.random() < 0.3 ? (num + 1) % 10 : num))
      );
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Auto-slide images every 3 seconds
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setSlideIndex((prev) =>
        prev + 1 >= sliderImages.length ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(slideInterval);
  }, [sliderImages.length]);

  return (
    <div className="w-[90vw] max-w-6xl mx-auto mt-10 flex flex-col gap-8">
      
      {/* Top Image with Counter */}
      <div className="relative w-full shadow-xl rounded-xl overflow-hidden group">
        <img
          src={topImage}
          alt="Top"
          className="w-full h-60 sm:h-80 md:h-96 lg:h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Counter */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2 bg-black/30 p-2 rounded-lg backdrop-blur-sm">
          {counter.map((digit, idx) => (
            <div
              key={idx}
              className="w-10 h-12 sm:w-12 sm:h-14 md:w-14 md:h-16 bg-gradient-to-b from-white to-gray-200 text-black font-extrabold flex items-center justify-center rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-110"
            >
              {digit}
            </div>
          ))}
        </div>
      </div>

      {/* Sliding Image Section */}
      <div className="relative overflow-hidden rounded-xl shadow-xl">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${(slideIndex * 100) / 3}%)`,
            width: `${(sliderImages.length / 3) * 100}%`,
          }}
        >
          {sliderImages.map((img, idx) => (
            <div key={idx} className="w-1/3 flex-shrink-0 p-2">
              <img
                src={img}
                alt={`slide-${idx}`}
                className="w-full h-48 sm:h-56 md:h-64 lg:h-72 object-cover rounded-xl shadow-md transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BoxWithCounterAndSlider;