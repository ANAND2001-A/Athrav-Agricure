import React, { useState, useEffect } from "react";

const products = [
  {
    id: 1,
    name: "Organic Fertilizer",
    image: "https://images.unsplash.com/photo-1589927986089-35812388d1f4",
  },
  {
    id: 2,
    name: "Bio Pesticide",
    image: "https://images.unsplash.com/photo-1598514982846-5a6c2e7a1c9b",
  },
  {
    id: 3,
    name: "Growth Booster",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449",
  },
  {
    id: 4,
    name: "Soil Conditioner",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
  },
  {
    id: 5,
    name: "Seed Treatment",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399",
  },
];

const ProductSlider = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(interval);
  }, [current]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? products.length - 1 : prev - 1
    );
  };

  return (
    <section className="bg-[#f9fafb] py-16">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-3xl font-bold text-[#2f2f5b] mb-10">
          Our Products
        </h2>

        <div className="relative flex items-center justify-center">

          {/* Slider */}
          <div className="flex items-center justify-center gap-6">

            {products.map((item, index) => {
              const isActive = index === current;
              const isSide =
                index === (current - 1 + products.length) % products.length ||
                index === (current + 1) % products.length;

              return (
                <div
                  key={item.id}
                  className={`transition-all duration-500 rounded-xl overflow-hidden
                    ${isActive ? "w-72 scale-110 z-10 shadow-xl" : ""}
                    ${isSide ? "w-60 opacity-70 blur-[1px]" : ""}
                    ${!isActive && !isSide ? "hidden md:block w-52 opacity-30" : ""}
                  `}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-48 w-full object-cover"
                  />
                  <div className="bg-white py-3">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.name}
                    </h3>
                  </div>
                </div>
              );
            })}

          </div>

          {/* Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 bg-white shadow px-3 py-2 rounded-full"
          >
            ◀
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 bg-white shadow px-3 py-2 rounded-full"
          >
            ▶
          </button>

        </div>

      </div>
    </section>
  );
};

export default ProductSlider;