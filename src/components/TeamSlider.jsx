import React, { useState, useEffect } from "react";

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

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(interval);
  }, [current]);

  const nextSlide = () => {
    if (current < teamData.length - 3) {
      setCurrent(current + 1);
    } else {
      setCurrent(0);
    }
  };

  const prevSlide = () => {
    if (current > 0) {
      setCurrent(current - 1);
    } else {
      setCurrent(teamData.length - 3);
    }
  };

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2f2f5b] mb-10">
          Our Team
        </h2>

        <div className="relative overflow-hidden">

          {/* Slider Track */}
          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(-${current * (100 / 3)}%)`,
            }}
          >
            {teamData.map((member) => (
              <div
                key={member.id}
                className="w-1/3 flex-shrink-0 px-4"
              >
                <div className="bg-gray-100 p-6 rounded-xl text-center shadow hover:shadow-lg transition">

                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-28 h-28 mx-auto rounded-full object-cover"
                  />

                  <h3 className="mt-4 text-lg font-semibold">
                    {member.name}
                  </h3>

                  <p className="text-gray-500">{member.role}</p>

                </div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-200 px-3 py-2 rounded-full"
          >
            ◀
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-200 px-3 py-2 rounded-full"
          >
            ▶
          </button>

        </div>

      </div>
    </section>
  );
};

export default TeamSlider;