import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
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

const studyImages = [
  {
    src: "/images/studys/sleepcurve_study.jpg",
    alt: "Sleep Curve Graph",
  },
  {
    src: "/images/studys/ingredients_study.jpg",
    alt: "Ingredient Impact Infographic",
  },
  {
    src: "/images/studys/diagram_study.jpg",
    alt: "Study Result 94 Percent",
  },
];

export default function CaseStudy() {
  return (
    <section
      id="casestudy"
      className="relative py-32 px-6 max-w-6xl mx-auto text-center"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 flex justify-center items-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-primary/20 blur-[160px] rounded-full" />
      </div>

      {/* Headline */}
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10"
      >
        Why GhostSleep™ Works
      </motion.h2>

      {/* Subheadline */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={2}
        className="text-gray-300 max-w-2xl mx-auto text-base md:text-lg mb-14 relative z-10"
      >
        GhostSleep™ combines clinical micro-dosing, botanical support, and real
        user data. Here’s why it helps you sleep better — without next-day
        drowsiness.
      </motion.p>

      {/* Images */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={3}
        className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center"
      >
        <AnimatePresence>
          {studyImages.map((img, i) => (
            <motion.img
              key={i}
              src={img.src}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.1 }}
              className="w-full max-w-xs rounded-2xl shadow-xl border border-white/10 hover:shadow-2xl transition-transform duration-300"
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
