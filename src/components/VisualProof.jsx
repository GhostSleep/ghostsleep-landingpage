import React from "react";
import { motion } from "framer-motion";
import GradientBlur from "./GradientBlur";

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

const visuals = [
  {
    img: "/images/ghostsleep-spray-bedside.jpg",
    desc: "Use the spray right before bed for a fast wind-down."
  },
  {
    img: "/images/ghostsleep-capsules-nightstand.jpg",
    desc: "Capsules support deep, sustained sleep all night long."
  },
  {
    img: "/images/ghostsleep-design-minimal.jpg",
    desc: "Designed to look as good on your shelf as it feels in your body."
  },
];

export default function VisualProof() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      id="visuals"
      className="relative py-24 px-6 max-w-6xl mx-auto"
    >
      

      <motion.h3
        variants={fadeUp}
        custom={1}
        className="text-3xl font-semibold text-ghostwhite text-center mb-12"
      >
        How GhostSleep™ fits into your night
      </motion.h3>

      <div className="grid gap-8 md:grid-cols-3">
        {visuals.map(({ img, desc }, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            custom={i + 2}
            className="bg-[#1a1921] rounded-xl p-4 shadow-md hover:shadow-xl transition relative overflow-hidden"
          >
            <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4">
              <img
                src={img}
                alt={desc}
                className="w-full h-full object-cover rounded-lg hover:scale-105 transition duration-500 ease-in-out"
              />
            </div>
            <p className="text-sm text-text text-center">{desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
