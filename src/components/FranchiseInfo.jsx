import React from "react";
import { Armchair, Gem, Store } from "lucide-react";

const Investment = () => {
  return (
    <section className="relative bg-[#f4f4f6] py-16 md:py-20 overflow-hidden">

      {/* Background Light Pattern */}
      <div className="absolute right-0 top-0 opacity-10 text-[200px] font-bold text-gray-300 pointer-events-none">
        $
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#2f2f5b] mb-14">
          Investment Requirements
        </h2>

        {/* Items */}
        <div className="grid md:grid-cols-3 gap-10 items-center">

          {/* Item 1 */}
          <div className="flex items-center justify-center gap-4 text-left">

            <div className="text-[#2f2f5b]">
              <Armchair size={50} />
            </div>

            <div>
              <p className="text-lg text-gray-600">Interiors:</p>
              <p className="text-xl font-bold text-[#2f2f5b]">
                ₹ 75 Lac.
              </p>
            </div>

          </div>

          {/* Item 2 */}
          <div className="flex items-center justify-center gap-4 text-left">

            <div className="text-[#2f2f5b]">
              <Gem size={50} />
            </div>

            <div>
              <p className="text-lg text-gray-600">Inventory:</p>
              <p className="text-xl font-bold text-[#2f2f5b]">
                ₹ 8 Cr. Onwards
              </p>
            </div>

          </div>

          {/* Item 3 */}
          <div className="flex items-center justify-center gap-4 text-left">

            <div className="text-[#2f2f5b]">
              <Store size={50} />
            </div>

            <div>
              <p className="text-lg text-gray-600">Store Size:</p>
              <p className="text-xl font-bold text-[#2f2f5b]">
                Min 1200 Sq. Ft.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Investment;