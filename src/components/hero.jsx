import { useEffect, useRef, useState } from "react";
import image1 from "../assets/images/1.jfif";
import image2 from "../assets/images/2.jfif";
import image3 from "../assets/images/3.jfif";
import image4 from "../assets/images/4.jfif";
import image5 from "../assets/images/5.jfif";
import image6 from "../assets/images/6.jfif";
import image7 from "../assets/images/7.jfif";

const images = [image1, image2, image3, image4, image5, image6, image7];

const Hero = () => {
  const trackRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(1);
  const [slideIndex, setSlideIndex] = useState(0);

  // Adjust visible images based on screen size
  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth >= 1280) setVisibleCount(4);
      else if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 768) setVisibleCount(2);
      else setVisibleCount(1);
    };

    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  // Automatic sliding
  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % images.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden mx-auto py-4 sm:py-6 lg:py-8 rounded-2xl max-w-7xl">
      {/* Gradient overlays */}
      <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-white z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white z-10 pointer-events-none"></div>

      <div
        ref={trackRef}
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${(100 / visibleCount) * slideIndex}%)`,
        }}
      >
        {images.concat(images).map((src, i) => (
          <div
            key={i}
            className="shrink-0 relative rounded-2xl overflow-hidden cursor-pointer transition-transform duration-500 hover:scale-105 hover:shadow-xl"
            style={{
              width: `calc(${100 / visibleCount}% - 1rem)`,
              marginRight: "1rem",
              height: window.innerWidth < 768 ? "40vh" : window.innerWidth < 1024 ? "45vh" : "55vh",
            }}
          >
            <img
              src={src}
              alt={`slide-${i}`}
              className="w-full h-full object-cover rounded-2xl"
            />
            {/* Optional overlay */}
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;