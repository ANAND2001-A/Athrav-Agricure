import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/images/herobg.png";
import brochure from "../assets/6__Athrav-Brochure-2022-Hindi-Final-CMP-5_compressed.pdf";
import { Download } from "lucide-react";

const Hero = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const stagger = {
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section
      className="relative min-h-[90vh] pt-40 flex items-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#272861]/95 to-[#272861]/80"></div>

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-10 w-full grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <motion.div
          className="text-white"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.h1
            variants={fadeUp}
            className="text-3xl md:text-5xl font-semibold leading-snug"
          >
            Northern India's Fastest Growing <br />
            Fertilizer Company
          </motion.h1>

          {/* Features */}
          <motion.div
            className="grid grid-cols-2 gap-8 mt-10 text-sm"
            variants={stagger}
          >
            {[
              ["Capital Appreciation*", "& Rapid ROI"],
              ["Exclusive", "Designs"],
              ["Operational", "Support"],
              ["Merchandising", "Support"],
              ["Marketing", "Support"],
              ["₹ 2,500 Cr* Inventory Access", "No extra investment"],
            ].map((item, index) => (
              <motion.div key={index} variants={fadeUp}>
                <p className="font-semibold text-green-400">{item[0]}</p>
                <p className="text-gray-300">{item[1]}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Form */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-green-500 rounded-2xl p-6 md:p-8 shadow-2xl w-full max-w-sm ml-auto"
        >
          <h2 className="text-xl md:text-2xl font-bold text-center text-[#272861] mb-6">
            BECOME A FRANCHISE PARTNER
          </h2>

          <form className="space-y-4">
            {[
              "Name*",
              "Mobile*",
              "Email*",
              "Pincode*",
              "Business Turnover (Yearly)",
            ].map((placeholder, i) => (
              <input
                key={i}
                placeholder={placeholder}
                className="w-full p-3 rounded border text-black focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            ))}

            {["State*", "Select City", "Select Budget", "Age Group"].map(
              (item, i) => (
                <select
                  key={i}
                  className="w-full p-3 rounded border text-black focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option>{item}</option>
                </select>
              )
            )}

            <button className="w-full bg-[#272861] text-white py-3 rounded-lg font-semibold hover:bg-green-500 transition-all duration-300">
              Verify & Submit
            </button>
          </form>
        </motion.div>
      </div>

      {/* Brochure Button */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="hidden md:block fixed right-0 top-1/2 -translate-y-1/2 z-[9999] group"
      >
        <a
          href={brochure}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="flex items-center bg-green-500 text-white shadow-lg rounded-l-full overflow-hidden
               transform translate-x-[75%] group-hover:translate-x-0
               transition-all duration-300 ease-in-out"
        >
          {/* ICON (always visible) */}
          <span className="bg-green-600 p-5 flex items-center justify-center">
            <Download size={18} />
          </span>

          {/* TEXT (hidden initially) */}
          <span className="px-4 py-3 font-semibold whitespace-nowrap">
            Download Brochure
          </span>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;