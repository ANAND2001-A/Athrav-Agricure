import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const teamData = [
  {
    id: 1,
    name: "Amit Sharma",
    role: "Founder & CEO",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Priya Verma",
    role: "Marketing Head",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Rahul Singh",
    role: "Operations Manager",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    id: 4,
    name: "Neha Gupta",
    role: "HR Manager",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 5,
    name: "Vikas Yadav",
    role: "Sales Head",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
  },
];

const TeamSlider = () => {
  const [current, setCurrent] = useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev < teamData.length - 1 ? prev + 1 : 0
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev < teamData.length - 1 ? prev + 1 : 0
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev > 0 ? prev - 1 : teamData.length - 1
    );
  };

  return (
    <section className="bg-[#272861] py-20 overflow-hidden text-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-16">
          Our <span className="text-green-400">Team</span>
        </h2>

        {/* Slider */}
        <div className="relative">

          <div className="flex justify-center items-center gap-6">

            {teamData.map((member, index) => {
              const isActive = index === current;
              const isSide =
                index === current - 1 || index === current + 1;

              return (
                <motion.div
                  key={member.id}
                  animate={{
                    scale: isActive ? 1.1 : 0.85,
                    opacity: isActive ? 1 : 0.5,
                    y: isActive ? -10 : 0,
                  }}
                  transition={{ duration: 0.5 }}
                  className={`relative w-72 p-6 rounded-3xl backdrop-blur-lg 
                    bg-white/10 border border-white/10 shadow-lg text-center`}
                >
                  {/* Glow */}
                  {isActive && (
                    <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-3xl"></div>
                  )}

                  {/* Image */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-28 h-28 mx-auto rounded-full object-cover border-4 border-green-400"
                  />

                  {/* Name */}
                  <h3 className="mt-4 text-xl font-semibold">
                    {member.name}
                  </h3>

                  {/* Role */}
                  <p className="text-green-300 text-sm">
                    {member.role}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-green-500 transition p-3 rounded-full"
          >
            ◀
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-green-500 transition p-3 rounded-full"
          >
            ▶
          </button>

        </div>
      </div>
    </section>
  );
};

export default TeamSlider;