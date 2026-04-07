import React from "react";
import { motion } from "framer-motion";
import { Armchair, Gem, Store } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.9 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.25,
      duration: 0.7,
      type: "spring",
    },
  }),
};

const Investment = () => {
  const data = [
    {
      icon: <Armchair size={50} />,
      title: "Interiors",
      value: "₹ 75 Lac.",
    },
    {
      icon: <Gem size={50} />,
      title: "Inventory",
      value: "₹ 8 Cr. Onwards",
    },
    {
      icon: <Store size={50} />,
      title: "Store Size",
      value: "Min 1200 Sq. Ft.",
    },
  ];

  return (
    <section className="relative py-20 overflow-hidden bg-[#272861] text-white">

      {/* Background Glow */}
      <div className="absolute -top-20 -left-20 w-[300px] h-[300px] bg-green-500 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-green-400 opacity-20 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-extrabold mb-16"
        >
          Investment{" "}
          <span className="text-green-400">Requirements</span>
        </motion.h2>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10">

          {data.map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              whileHover={{
                y: -12,
                scale: 1.06,
              }}
              className="group relative p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/10 shadow-lg transition-all"
            >
              {/* Glow */}
              <div className="absolute inset-0 rounded-3xl bg-green-500/20 opacity-0 group-hover:opacity-100 blur-xl transition"></div>

              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 12, scale: 1.25 }}
                className="mb-4 text-green-400 flex justify-center"
              >
                {item.icon}
              </motion.div>

              {/* Title */}
              <p className="text-lg text-gray-300 mb-2">
                {item.title}
              </p>

              {/* Value */}
              <p className="text-2xl md:text-3xl font-bold text-white">
                {item.value}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Investment;