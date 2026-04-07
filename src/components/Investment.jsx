import React from "react";
import { motion } from "framer-motion";

const Investment = () => {
  return (
    <section className="bg-[#272861] text-white py-20 text-center px-6">
      
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-6"
      >
        Investment Details
      </motion.h2>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl mx-auto p-10 rounded-2xl bg-white/10 backdrop-blur-md border border-green-500/30 shadow-lg hover:shadow-green-500/40 transition duration-300"
      >
        <p className="text-xl mb-4 text-gray-200">
          Investment starts from
        </p>

        <h3 className="text-3xl font-bold text-green-400">
          ₹20 Lakhs – ₹1 Crore+
        </h3>
      </motion.div>
      
    </section>
  );
};

export default Investment;