import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  galleryCategories,
  galleryItems,
} from "../components/data/galleryDatahomepage";

const GallerySlider = () => {
  const [currentIndex, setCurrentIndex] = useState(2);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null); // ⭐ NEW

  const startX = useRef(0);
  const startIndex = useRef(0);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((i) => i.category === selectedCategory);

  const loopItems = [
    ...filteredItems.slice(-2),
    ...filteredItems,
    ...filteredItems.slice(0, 2),
  ];

  useEffect(() => {
    setCurrentIndex(2);
  }, [selectedCategory]);

  useEffect(() => {
    if (isHovered || isDragging) return;
    const int = setInterval(() => {
      setCurrentIndex((p) => p + 1);
    }, 2500);
    return () => clearInterval(int);
  }, [isHovered, isDragging]);

  useEffect(() => {
    if (currentIndex >= loopItems.length - 2) {
      setTimeout(() => setCurrentIndex(2), 400);
    }
    if (currentIndex <= 0) {
      setTimeout(() => setCurrentIndex(filteredItems.length), 400);
    }
  }, [currentIndex, loopItems.length, filteredItems.length]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    startX.current = e.pageX;
    startIndex.current = currentIndex;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const diff = (e.pageX - startX.current) / 200;
    setCurrentIndex(startIndex.current - diff);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setCurrentIndex((p) => Math.round(p));
  };

  const getInitialAnimation = (idx) => {
    const dirs = [
      { x: -200, y: 0 },
      { x: 200, y: 0 },
      { x: 0, y: -200 },
      { x: 0, y: 200 },
    ];
    return dirs[idx % 4];
  };

  return (
    <>
      <div className="w-full mt-16 px-4 flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-extrabold mb-6 text-center text-green-500"
        >
           Our Image & Awards 
        </motion.h2>

        {/* CATEGORY */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center text-[#1f1f3a]">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === cat
                  ? "bg-green-500 text-[#1f1f3a] scale-110 shadow-xl"
                  : "bg-green-50 border hover:bg-green-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* SLIDER */}
        <div
          className="relative w-full max-w-7xl overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            handleMouseUp();
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          <div
            className="flex items-center"
            style={{
              transform: `translateX(calc(50% - ${currentIndex * 33.33}% - 16.66%))`,
              transition: isDragging
                ? "none"
                : "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {loopItems.map((item, idx) => {
              const pos = idx - currentIndex;
              const isActive = Math.abs(pos) < 0.5;

              return (
                <div
                  key={idx}
                  className="flex-shrink-0 px-3 flex justify-center w-1/3"
                >
                  <motion.div
                    initial={{
                      opacity: 0,
                      ...getInitialAnimation(idx),
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      scale: isActive ? 1.2 : 0.85,
                      rotate: isActive ? 0 : pos * 5,
                      zIndex: isActive ? 10 : 1,
                      filter: isActive ? "none" : "blur(2px)",
                      opacity: isActive ? 1 : 0.6,
                    }}
                    className="relative w-full group cursor-pointer"
                    onClick={() => setSelectedImage(item)} // ⭐ CLICK
                  >
                    <div className="overflow-hidden rounded-[40px]">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-80 md:h-[420px] object-cover"
                      />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 🔥 FULLSCREEN MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage.thumbnail}
              alt=""
              className="max-w-[90%] max-h-[90%] rounded-2xl"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.4 }}
            />

            {/* CLOSE BUTTON */}
            <button
              className="absolute top-6 right-6 text-white text-3xl"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GallerySlider;