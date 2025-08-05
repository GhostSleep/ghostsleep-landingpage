import React from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  {
    name: "Sophie M.",
    title: "Calmest sleep I've had in years.",
    quote:
      "Tried GhostSleep after struggling for months. The microdose is perfect – I wake up fresh, not groggy.",
  },
  {
    name: "Luca B.",
    title: "Perfect for stressful travel.",
    quote:
      "As a frequent traveler, this is my go-to. The spray kicks in fast and the tablets help me stay asleep.",
  },
  {
    name: "Ana R.",
    title: "Subtle, gentle, and clean.",
    quote:
      "I love that it’s not overpowering. I fall asleep without realizing – no side effects, no fog.",
  },
  {
    name: "David L.",
    title: "Actually stylish supplements.",
    quote:
      "The packaging looks premium, and the science is real. Finally something I trust on my shelf.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const settings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 7000,
  arrows: false,
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 px-6 max-w-4xl mx-auto">
      {/* Subtle background glow */}
      <div className="absolute inset-0 z-0 flex justify-center items-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-primary opacity-10 blur-[160px] rounded-full"></div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        custom={testimonials.length + 2}
        className="mt-32 relative z-10 text-center bg-primary/10 border border-primary/20 rounded-2xl py-12 px-6 backdrop-blur-md shadow-xl"
      >
        <h3 className="text-2xl md:text-3xl font-bold text-ghostwhite mb-4">
          Sleep better. Or it’s free.
        </h3>
        <p className="text-text mb-8 max-w-xl mx-auto text-sm md:text-base">
          Try GhostSleep™ risk-free. If you don’t feel a difference in 14 nights, we’ll refund you. No questions asked.
        </p>
        <a
          href="#products"
          className="inline-block bg-primary text-ghostwhite font-semibold px-10 py-4 rounded-full hover:bg-primary/90 transition shadow-lg hover:shadow-2xl"
        >
          Order Now
        </a>
      </motion.div>
    </section>
  );
}
