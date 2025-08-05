import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, CheckCircle, Globe2, CheckSquare } from "lucide-react";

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

const certificates = [
  {
    icon: <ShieldCheck className="w-7 h-7 text-primary" />, 
    title: "EU Compliant",
    desc: "Formulas meet EU regulations for over-the-counter supplements. No prescription needed."
  },
  {
    icon: <CheckCircle className="w-7 h-7 text-primary" />, 
    title: "Clinically Backed",
    desc: "Ingredients supported by peer-reviewed research on sleep, stress and recovery."
  },
  {
    icon: <Globe2 className="w-7 h-7 text-primary" />, 
    title: "Sustainably Sourced",
    desc: "Botanicals and packaging sourced with care – 100% vegan, no animal testing."
  },
  {
    icon: <CheckSquare className="w-7 h-7 text-primary" />, 
    title: "GMP Certified",
    desc: "Manufactured in GMP-certified facilities. Quality controlled & independently tested."
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="relative py-28 px-6 max-w-6xl mx-auto text-center"
    >
      {/* Subtle glowing background */}
      <div className="absolute inset-0 z-0 flex justify-center items-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-primary opacity-10 blur-[160px] rounded-full"></div>
      </div>

      {/* Title */}
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={1}
        className="text-3xl md:text-4xl font-bold text-ghostwhite mb-16 relative z-10"
      >
        Certified. Trusted. Clean.
      </motion.h2>

      {/* Certificate Cards */}
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 relative z-10">
        {certificates.map(({ icon, title, desc }, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i + 2}
            className="bg-[#141218]/60 border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition duration-300 backdrop-blur-md hover:scale-[1.02] hover:border-primary/30"
          >
            <div className="mb-4 flex justify-center">{icon}</div>
            <h3 className="text-lg font-semibold mb-2 text-ghostwhite">{title}</h3>
            <p className="text-text text-sm leading-relaxed">{desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
