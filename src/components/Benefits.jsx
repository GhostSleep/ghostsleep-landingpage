import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Leaf, Shield } from "lucide-react";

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

const benefitsData = [
  {
    icon: Moon,
    title: "Gentle & Effective",
    desc: "0.29 mg Melatonin + adaptogens for a balanced, non-groggy sleep.",
    extra: ["Clinically balanced dosage", "Fast onset, smooth wake-up"]
  },
  {
    icon: Leaf,
    title: "Botanical Ingredients",
    desc: "Passionflower, Ashwagandha, L-Theanine – clean & calming.",
    extra: ["Non-synthetic compounds", "Synergistic adaptogens"]
  },
  {
    icon: Shield,
    title: "EU Safe",
    desc: "Micro-dosed below EU threshold. No prescription. No side effects.",
    extra: ["Legal across Europe", "Backed by research"]
  },
];

export default function Benefits() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleOpen = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="benefits"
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
        Why GhostSleep™ Works
      </motion.h2>

      <div className="grid gap-12 md:grid-cols-3 relative z-10">
        {benefitsData.map(({ icon: Icon, title, desc, extra }, i) => {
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
              onClick={() => toggleOpen(i)}
            >
              <motion.div whileHover={{ scale: 1.2 }} className="mb-4 flex justify-center w-full">
                <Icon className="w-7 h-7 text-primary transition-transform duration-300 group-hover:scale-125" />
              </motion.div>
              <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
              <p className="text-sm text-gray-300 mb-4">{desc}</p>
              <button
                className="text-xs text-primary hover:underline mb-3 transition"
              >
                {isOpen ? "Hide Details" : "View Details"}
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-xs text-gray-400 mb-4 space-y-1 list-disc list-inside"
                  >
                    {extra.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
