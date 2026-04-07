import React from "react";
import { motion } from "framer-motion";

const benefits = [
  "Trusted Brand",
  "High ROI",
  "Marketing Support",
  "Training & Setup",
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Benefits = () => {
  return (
    <section className="py-20 bg-[#272861] text-white">
      {/* Heading */}
      <h2 className="text-center text-4xl font-bold mb-14">
        Why Choose Us
      </h2>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-4 gap-8 px-6 max-w-7xl mx-auto"
      >
        {benefits.map((item, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ scale: 1.08 }}
            className="p-8 rounded-2xl text-center bg-white/10 backdrop-blur-md border border-green-500/30 shadow-lg hover:shadow-green-500/40 transition duration-300"
          >
            {/* Icon Circle */}
            <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-500/20 border border-green-500">
              <span className="text-green-400 text-xl">✔</span>
            </div>

            {/* Text */}
            <p className="font-semibold text-lg">{item}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Benefits;