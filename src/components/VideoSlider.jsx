// src/components/VideoSlider.jsx

import React, { useEffect, useState, useRef } from "react";
import { videoData } from "../components/data/videoData";

const VideoSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRefs = useRef([]);

  // ✅ Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === videoData.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // ✅ Auto Play Active Video
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === currentIndex) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [currentIndex]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
        Our Videos
      </h2>

      {/* Slider Container */}
      <div className="relative overflow-hidden rounded-xl shadow-lg">

        {/* Slides */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {videoData.map((item, index) => (
            <div
              key={item.id}
              className="w-full flex-shrink-0"
            >
              {/* Video */}
              <video
                ref={(el) => (videoRefs.current[index] = el)}
                src={item.video}
                muted
                playsInline
                className="
                  w-full 
                  h-[200px] 
                  sm:h-[280px] 
                  md:h-[400px] 
                  lg:h-[450px] 
                  object-cover
                "
              />

              {/* Title */}
              <div className="p-3 md:p-4 bg-white text-center">
                <h3 className="text-sm md:text-lg font-semibold text-black">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Dots (Fixed for Mobile) */}
        <div className="
  absolute 
  bottom-[-20px] 
  md:bottom-[-25px] 
  left-1/2 
  -translate-x-1/2 
  flex 
  gap-2 
  bg-white/70 
  backdrop-blur-sm 
  px-3 py-1 
  rounded-full
">
          {videoData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`
                w-2.5 h-2.5 md:w-3 md:h-3 
                rounded-full transition-all
                ${
                  currentIndex === index
                    ? "bg-green-600 scale-110"
                    : "bg-gray-300"
                }
              `}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default VideoSlider;