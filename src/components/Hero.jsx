import React from "react";
import heroImg from "../assets/images/herobg.png";
import brochure from "../assets/6__Athrav-Brochure-2022-Hindi-Final-CMP-5_compressed.pdf";
import { Download } from "lucide-react";

const Hero = () => {
  return (
    <section
      className="relative min-h-[90vh] pt-24 flex items-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${heroImg})` }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2f2f5b]/90 to-[#2f2f5b]/60"></div>

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-10 w-full grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div className="text-white">

          <h1 className="text-3xl md:text-5xl font-semibold leading-snug">
          Northern India's Fastest Growing  <br />
          Fertilizer Company
          </h1>

          {/* Features */}
          <div className="grid grid-cols-2 gap-8 mt-10 text-sm">

            <div>
              <p className="font-semibold">Capital Appreciation*</p>
              <p className="text-gray-300">& Rapid ROI</p>
            </div>

            <div>
              <p className="font-semibold">Exclusive</p>
              <p className="text-gray-300">Designs</p>
            </div>

            <div>
              <p className="font-semibold">Operational</p>
              <p className="text-gray-300">Support</p>
            </div>

            <div>
              <p className="font-semibold">Merchandising</p>
              <p className="text-gray-300">Support</p>
            </div>

            <div>
              <p className="font-semibold">Marketing</p>
              <p className="text-gray-300">Support</p>
            </div>

            <div>
              <p className="font-semibold">
                ₹ 2,500 Cr* Inventory Access
              </p>
              <p className="text-gray-300">No extra investment</p>
            </div>

          </div>

        </div>

        {/* Right Form */}
        <div className="bg-gray-100 rounded-2xl p-6 md:p-8 shadow-xl w-full max-w-sm ml-auto">

          <h2 className="text-xl md:text-2xl font-bold text-center text-[#2f2f5b] mb-6">
            BECOME A FRANCHISE PARTNER
          </h2>

          <form className="space-y-4">

            <input className="w-full p-3 rounded border text-black" placeholder="Name*" />
            <input className="w-full p-3 rounded border text-black" placeholder="Mobile*" />
            <input className="w-full p-3 rounded border text-black" placeholder="Email*" />

            <select className="w-full p-3 rounded border text-black">
              <option>State*</option>
            </select>

            <select className="w-full p-3 rounded border text-black">
              <option>Select City</option>
            </select>

            <input className="w-full p-3 rounded border text-black" placeholder="Pincode*" />

            <select className="w-full p-3 rounded border text-black">
              <option>Select Budget</option>
            </select>

            <select className="w-full p-3 rounded border text-black">
              <option>Age Group</option>
            </select>

            <input
              className="w-full p-3 rounded border text-black"
              placeholder="Business Turnover (Yearly)"
            />

            <button className="w-full bg-[#2f2f5b] text-white py-3 rounded-lg font-semibold hover:bg-[#25254a] transition">
              Verify & Submit
            </button>

          </form>

        </div>

      </div>

      {/* 🔥 Vertical Brochure Button */}
      <div className="hidden md:block absolute right-2 top-1/2 -translate-y-1/2 rotate-90 origin-right z-[9999]">

        <a
          href={brochure}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="flex items-center gap-2 bg-yellow-400 text-black px-4 py-2 rounded-t-md font-semibold shadow hover:bg-yellow-500 transition"
        >
          <Download size={16} />
          Download Brochure
        </a>

      </div>

    </section>
  );
};

export default Hero;