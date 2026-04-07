import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "NPK",
    image: "src/assets/productImage/Bags Mock up/IMG-20230711-WA0105 - Copy.jpg",
  },
  {
    id: 2,
    name: "PROM",
    image: "src/assets/productImage/Bags Mock up/Prom Front.jpg",
  },
  {
    id: 3,
    name: "Sulphur",
    image: "src/assets/productImage/Lucknow Factor Products/IMG-20230711-WA0058.jpg",
  },
  {
    id: 4,
    name: "AN-84",
    image: "src/assets/productImage/Lucknow Factor Products/IMG-20230711-WA0076.jpg",
  },
  {
    id: 5,
    name: "Raizobiyam",
    image: "src/assets/productImage/Lucknow Factor Products/WhatsApp Image 2024-03-17 at 21.21.04_94b12582.jpg",
  },
];

const ProductSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3500);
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
    <section className="bg-[#272861] py-20 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto text-center px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-14"
        >
          Our Products
        </motion.h2>

        {/* Slider */}
        <div className="relative flex items-center justify-center">

          <div className="flex items-center justify-center gap-8">

            {products.map((item, index) => {
              const isActive = index === current;
              const isSide =
                index === (current - 1 + products.length) % products.length ||
                index === (current + 1) % products.length;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: isActive ? 1 : isSide ? 0.7 : 0.3,
                    scale: isActive ? 1.15 : isSide ? 0.95 : 0.8,
                  }}
                  transition={{ duration: 0.5 }}
                  className={`rounded-2xl overflow-hidden backdrop-blur-md border
                  ${isActive ? "z-10 border-green-500 shadow-[0_0_25px_#22c55e]" : "border-white/20"}
                  ${!isActive && !isSide ? "hidden md:block" : ""}
                  `}
                  style={{ width: isActive ? "300px" : isSide ? "240px" : "200px" }}
                >
                  {/* Image */}
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-56 w-full object-cover"
                    />

                    {/* Overlay Glow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="bg-white/10 py-4">
                    <h3 className="text-lg font-semibold text-green-400">
                      {item.name}
                    </h3>
                  </div>
                </motion.div>
              );
            })}

          </div>

          {/* Left Button */}
          <button
            onClick={prevSlide}
            className="absolute left-2 md:left-0 bg-white/10 backdrop-blur-md border border-green-500 text-green-400 hover:bg-green-500 hover:text-white transition px-4 py-2 rounded-full shadow-lg"
          >
            ◀
          </button>

          {/* Right Button */}
          <button
            onClick={nextSlide}
            className="absolute right-2 md:right-0 bg-white/10 backdrop-blur-md border border-green-500 text-green-400 hover:bg-green-500 hover:text-white transition px-4 py-2 rounded-full shadow-lg"
          >
            ▶
          </button>

        </div>

      </div>
    </section>
  );
};

export default ProductSlider;