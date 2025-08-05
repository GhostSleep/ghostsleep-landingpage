import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Is 0.29 mg of melatonin effective?",
    answer:
      "Yes. Scientific studies show that micro-doses under 0.3 mg can support natural sleep cycles without causing grogginess the next morning.",
  },
  {
    question: "Will I feel drowsy the next day?",
    answer:
      "No. GhostSleep is designed to promote natural sleep without morning fog. It's non-habit forming and leaves you clear-headed.",
  },
  {
    question: "Do I need a prescription?",
    answer:
      "No. GhostSleep contains safe, micro-dosed ingredients that fall below EU regulatory thresholds, making it available without a prescription.",
  },
  {
    question: "Can I use GhostSleep every night?",
    answer:
      "Yes. Our formulas are designed for gentle, long-term use with no dependency effects.",
  },
  {
    question: "What's the difference between spray and tablets?",
    answer:
      "The spray acts fast and is great for falling asleep quickly. Tablets release slowly for deep, sustained sleep.",
  },
  {
    question: "Is GhostSleep vegan and cruelty-free?",
    answer:
      "Absolutely. All ingredients are plant-based, and no testing is done on animals."
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-32 px-6 max-w-4xl mx-auto">
      {/* Glow Background */}
      <div className="absolute inset-0 z-0 flex justify-center items-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-primary opacity-10 blur-[160px] rounded-full"></div>
      </div>

      {/* Heading */}
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={1}
        className="text-3xl md:text-4xl font-bold text-ghostwhite text-center mb-16 relative z-10"
      >
        Frequently Asked Questions
      </motion.h2>

      {/* FAQ List */}
      <div className="relative z-10 space-y-4">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i + 2}
            className="bg-black/20 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(i)}
              className="flex justify-between items-center w-full text-left p-4 text-ghostwhite font-medium"
            >
              {faq.question}
              <ChevronDown
                className={`w-5 h-5 transform transition-transform duration-300 ${openIndex === i ? "rotate-180" : "rotate-0"}`}
              />
            </button>
            {openIndex === i && (
              <div className="px-4 pb-4 text-sm text-text">{faq.answer}</div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
