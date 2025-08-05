import React from "react";
import { motion } from "framer-motion";
import GradientBlur from "./GradientBlur";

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

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100vh] flex flex-col justify-center items-center text-center px-6 pt-40 pb-24 bg-background"
    >
      <GradientBlur position="bottom" />

      {/* Glow behind text */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-center items-center pt-40">
        <div className="w-[400px] h-[400px] bg-primary opacity-30 blur-3xl rounded-full" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-6xl font-extrabold text-ghostwhite leading-tight tracking-tight"
        >
          Sleep Like a Ghost.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="mt-6 text-lg md:text-2xl text-text max-w-xl mx-auto"
        >
          Ultra-clean, botanical micro-dosing for a silent drift into deep, uninterrupted sleep.
        </motion.p>

        <motion.a
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          href="#products"
          className="mt-12 inline-block bg-primary text-ghostwhite font-semibold px-10 py-4 rounded-full hover:bg-primary/90 transition shadow-xl hover:shadow-2xl"
        >
          Order Now
        </motion.a>
      </div>
    </section>
  );
}