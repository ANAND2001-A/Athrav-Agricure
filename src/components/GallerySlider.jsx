import React, { useState, useEffect, useRef } from "react";
import { galleryCategories, galleryItems } from "../components/data/galleryDatahomepage";

const GallerySlider = () => {
  const [visibleCards, setVisibleCards] = useState(3);

  const [currentIndex, setCurrentIndex] = useState(3);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [transition, setTransition] = useState(true);

  const startX = useRef(0);
  const startIndex = useRef(0);

  // ✅ RESPONSIVE CARDS
  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1); // mobile
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2); // tablet
      } else {
        setVisibleCards(3); // desktop
      }
    };

    updateCards();
    window.addEventListener("resize", updateCards);
    return () => window.removeEventListener("resize", updateCards);
  }, []);

  // ✅ Filter items
  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  // ✅ Infinite loop
  const loopItems = [
    ...filteredItems.slice(-visibleCards),
    ...filteredItems,
    ...filteredItems.slice(0, visibleCards),
  ];

  // ✅ Reset index when screen changes
  useEffect(() => {
    setCurrentIndex(visibleCards);
  }, [visibleCards, selectedCategory]);

  // ✅ AUTO SLIDE
  useEffect(() => {
    if (isHovered || isDragging) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 2500);

    return () => clearInterval(interval);
  }, [isHovered, isDragging]);

  // ✅ Infinite loop fix
  useEffect(() => {
    if (currentIndex === loopItems.length - visibleCards) {
      setTimeout(() => {
        setTransition(false);
        setCurrentIndex(visibleCards);
      }, 500);
    }

    if (currentIndex === 0) {
      setTimeout(() => {
        setTransition(false);
        setCurrentIndex(filteredItems.length);
      }, 500);
    }

    setTimeout(() => setTransition(true), 50);
  }, [currentIndex, loopItems.length, filteredItems.length, visibleCards]);

  // 🖱️ DRAG
  const handleMouseDown = (e) => {
    setIsDragging(true);
    startX.current = e.pageX;
    startIndex.current = currentIndex;
    setTransition(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const diff = (e.pageX - startX.current) / 250;
    setCurrentIndex(startIndex.current - diff);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setTransition(true);
    setCurrentIndex((prev) => Math.round(prev));
  };

  return (
    <div className="flex flex-col items-center justify-center w-full mt-10 px-4">
       {/* Heading */}
       <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
        Our Image And Awards
      </h2>
      {/* Categories */}
      <div className="flex justify-center gap-2 mb-6 flex-wrap">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 text-sm md:px-4 md:py-2 rounded-full border ${
              selectedCategory === cat
                ? "bg-green-600 text-white"
                : "bg-white text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Slider */}
      <div
        className="relative w-full max-w-6xl overflow-hidden cursor-grab active:cursor-grabbing select-none"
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
          className="flex"
          style={{
            transform: `translateX(-${
              (currentIndex * 100) / visibleCards
            }%)`,
            transition: transition ? "transform 0.5s linear" : "none",
          }}
        >
          {loopItems.map((item, idx) => (
            <div
              key={idx}
              className={`flex-shrink-0 px-2 ${
                visibleCards === 1
                  ? "w-full"
                  : visibleCards === 2
                  ? "w-1/2"
                  : "w-1/3"
              }`}
            >
              <div className="bg-white rounded-xl shadow-md overflow-hidden text-center">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-48 md:h-52 object-cover"
                />

                <div className="p-3 md:p-4 flex flex-col items-center">
                  <h3 className="font-semibold text-base md:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-xs md:text-sm mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GallerySlider;