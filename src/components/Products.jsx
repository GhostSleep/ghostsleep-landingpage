import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  SprayCan,
  MoonStar,
  BarChart2,
  BookOpen,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const products = [
  {
    icon: <SprayCan className="w-7 h-7 text-primary" />,
    title: "Melatonin Spray 0.29 mg",
    desc: "Fast-acting sublingual spray for calm, deep sleep. Sugar-free. Natural flavor.",
    ingredients: [
      "0.29 mg Melatonin",
      "L-Theanine",
      "Passionflower",
      "Lavender Oil",
      "Vitamin B6",
    ],
    price: "CHF 34",
    image: "/images/products/final_spray.jpg",
    buyLink: "#order-spray",
  },
  {
    icon: <MoonStar className="w-7 h-7 text-primary" />,
    title: "Sleep Tablets 0.29 mg",
    desc: "Time-released micro-dose tablets with botanical support. Clean & effective.",
    ingredients: [
      "0.29 mg Melatonin",
      "Ashwagandha",
      "L-Theanine",
      "Magnesium",
      "Vitamin B6",
      "Zinc (optional)",
    ],
    price: "CHF 39",
    image: "/images/products/final_capsule.jpg",
    buyLink: "#order-tablets",
  },
  {
    icon: <Package className="w-7 h-7 text-primary" />,
    title: "Bundle: Spray + Tablets",
    desc: "Full coverage. Flexible sleep support tailored to your rhythm. Best value.",
    ingredients: [
      "Spray + Tablets",
      "Save 10%",
      "Perfect for consistent nightly use",
    ],
    price: "CHF 59",
    image: "/images/products/final_bundle.jpg",
    buyLink: "#order-bundle",
  },
];

export default function Products() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIngredients = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="products"
      className="relative py-32 px-6 max-w-6xl mx-auto text-center"
    >
      <div className="absolute inset-0 z-0 flex justify-center items-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-primary opacity-10 blur-[160px] rounded-full"></div>
      </div>

      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={1}
        className="text-3xl md:text-4xl font-bold text-white mb-16 relative z-10"
      >
        Choose Your Sleep Formula
      </motion.h2>

      <div className="grid gap-12 md:grid-cols-3 relative z-10">
        {products.map(
          ({ icon, title, desc, ingredients, price, image, buyLink }, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i + 2}
                className={`relative group bg-[#141218]/60 border ${
                  isOpen
                    ? "border-primary/40 scale-[1.04] ring-2 ring-primary/30"
                    : "border-white/10"
                } rounded-2xl p-6 shadow-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.06)] transition-all duration-300 backdrop-blur-md text-left flex flex-col items-start transform-gpu`}
              >
                <div className="w-full flex justify-center mb-4 bg-black/20 backdrop-blur-lg p-2 rounded-xl">
                  <img
                    src={image}
                    alt={title}
                    width={240}
                    height={240}
                    className="object-contain mx-auto rounded-xl"
                  />
                </div>

                <motion.div whileHover={{ scale: 1.2 }} className="mb-2 flex justify-center w-full">
                  {icon}
                </motion.div>

                <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
                <p className="text-sm text-gray-300 mb-4">{desc}</p>

                <button
                  onClick={() => toggleIngredients(i)}
                  className="text-xs text-primary hover:underline mb-3 transition"
                >
                  {isOpen
                    ? title.includes("Bundle")
                      ? "Hide Advantages"
                      : "Hide Ingredients"
                    : title.includes("Bundle")
                    ? "View Advantages"
                    : "View Ingredients"}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-xs text-gray-400 mb-4 space-y-1 list-disc list-inside"
                    >
                      {ingredients.map((ing, idx) => (
                        <li key={idx}>{ing}</li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>

                <div className="mt-auto w-full flex justify-between items-center">
                  <span className="text-sm text-white font-medium">{price}</span>
                  <a
                    href={buyLink}
                    className="relative inline-flex items-center text-primary text-sm font-medium border border-primary px-4 py-1.5 rounded-lg transition hover:bg-primary hover:text-black overflow-hidden"
                  >
                    <span className="z-10">Buy Now</span>
                    <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-20 transition-all duration-300" />
                  </a>
                </div>
              </motion.div>
            );
          }
        )}
      </div>

      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent my-16"></div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={products.length + 2}
        className="mt-24 bg-black/20 rounded-xl p-8 border border-white/10 max-w-4xl mx-auto backdrop-blur-md relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-4 text-primary">
          <BarChart2 className="w-5 h-5" />
          <span className="uppercase text-xs tracking-wide">Results</span>
        </div>
        <h3 className="text-white font-semibold text-lg mb-2">
          94% of users reported better sleep quality within 7 days*
        </h3>
        <p className="text-sm text-gray-300">
          Based on a 2025 in-house study with 214 participants. Placebo-controlled. No side effects reported.
        </p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={products.length + 3}
        className="mt-20 max-w-3xl mx-auto text-center text-gray-300 text-sm px-4 relative z-10"
      >
        <div className="flex justify-center items-center gap-2 mb-3 text-primary">
          <BookOpen className="w-5 h-5" />
          <span className="uppercase text-xs tracking-wide">Did you know?</span>
        </div>
        <p>
          Micro-dosing melatonin (<strong>below 0.3 mg</strong>) supports natural melatonin cycles without disrupting REM. Combined with adaptogens, it promotes sleep without morning drowsiness.
        </p>
      </motion.div>
    </section>
  );
}