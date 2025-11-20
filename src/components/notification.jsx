import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SpeakerWaveIcon, EnvelopeIcon } from "@heroicons/react/24/solid";

const Notification = () => {
  const textRef = useRef(null);

  useEffect(() => {
    const textWidth = textRef.current.offsetWidth;
    gsap.fromTo(
      textRef.current,
      { x: window.innerWidth },
      {
        x: -textWidth,
        duration: 10,
        ease: "linear",
        repeat: -1,
      }
    );
  }, []);

  return (
    <div className="w-screen bg-gray-900 text-white flex items-center relative overflow-hidden h-12">
      <div className="absolute left-4 z-10">
        <SpeakerWaveIcon className="h-6 w-6" />
      </div>

      <div ref={textRef} className="whitespace-nowrap absolute left-0">

        BREAKING NEWS!! BREAKING NEWS!!
      </div>

      <div className="absolute right-4 z-10">
        <EnvelopeIcon className="h-6 w-6" />
      </div>
    </div>
  );
};

export default Notification;