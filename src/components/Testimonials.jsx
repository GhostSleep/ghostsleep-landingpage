import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GradientBlur from "./GradientBlur";

const testimonials = [
  {
    name: "Adrian",
    image: "/images/testimonials/adrian_35.jpg",
    text: "I’ve tried so many sleep products—this one actually works.",
    stars: 5,
  },
  {
    name: "Alex",
    image: "/images/testimonials/alex_25.jpg",
    text: "Subtle, effective, and no grogginess. GhostSleep is a game changer.",
    stars: 5,
  },
  {
    name: "Amara",
    image: "/images/testimonials/amara_22.jpg",
    text: "Finally something that looks good *and* helps me sleep.",
    stars: 4,
  },
  {
    name: "Anna-Lena",
    image: "/images/testimonials/anna_lena_27.jpg",
    text: "I wake up clear-headed, even after only 6 hours. Amazing.",
    stars: 5,
  },
  {
    name: "Ben",
    image: "/images/testimonials/ben_23.jpg",
    text: "Love the design and the calm it brings.",
    stars: 4,
  },
  {
    name: "Brigitte",
    image: "/images/testimonials/brigitte_65.jpg",
    text: "Great for travel. I use the spray on flights.",
    stars: 5,
  },
  {
    name: "Chiara",
    image: "/images/testimonials/chiara_29.jpg",
    text: "My anxiety at night has dropped since using it.",
    stars: 5,
  },
  {
    name: "Elena",
    image: "/images/testimonials/elena_19.jpg",
    text: "Stylish packaging, works quickly, perfect dose.",
    stars: 5,
  },
  {
    name: "Eric",
    image: "/images/testimonials/eric_31.jpg",
    text: "It’s become a non-negotiable in my night routine.",
    stars: 5,
  },
  {
    name: "Finn",
    image: "/images/testimonials/finn_26.jpg",
    text: "Gives me peace before bed without making me sleepy during the day.",
    stars: 4,
  },
  {
    name: "Giuseppe",
    image: "/images/testimonials/giuseppe_65.jpg",
    text: "Tried it once, slept like a ghost. Never looked back.",
    stars: 5,
  },
  {
    name: "Isabelle",
    image: "/images/testimonials/isabelle_33.jpg",
    text: "Honestly didn’t expect much. Blown away.",
    stars: 5,
  },
  {
    name: "Jonas",
    image: "/images/testimonials/jonas_18.jpg",
    text: "Perfect gift for friends with sleep issues.",
    stars: 4,
  },
  {
    name: "Lara",
    image: "/images/testimonials/lara_27.jpg",
    text: "Simple formula, real results.",
    stars: 5,
  },
  {
    name: "Leonardo",
    image: "/images/testimonials/leonardo_29.jpg",
    text: "Finally a melatonin product that doesn’t knock me out too hard.",
    stars: 4,
  },
  {
    name: "Marius",
    image: "/images/testimonials/marius_33.jpg",
    text: "Soft, soothing, and beautiful to look at.",
    stars: 5,
  },
  {
    name: "Nico",
    image: "/images/testimonials/nico_18.jpg",
    text: "Even my skeptical partner now uses it.",
    stars: 5,
  },
  {
    name: "Noémie",
    image: "/images/testimonials/noémie_18.jpg",
    text: "My dreams feel clearer. Don’t know how, but I love it.",
    stars: 5,
  },
  {
    name: "Olga",
    image: "/images/testimonials/olga_61.jpg",
    text: "Honestly: worth every cent.",
    stars: 5,
  },
  {
    name: "Priya",
    image: "/images/testimonials/priya_31.jpg",
    text: "Mild taste, no side effects. I’m in.",
    stars: 4,
  },
  {
    name: "Raul",
    image: "/images/testimonials/raul_45.jpg",
    text: "Slept through the night, woke up smiling.",
    stars: 5,
  },
  {
    name: "Selin",
    image: "/images/testimonials/selin_26.jpg",
    text: "I’ve reordered 3 times already.",
    stars: 5,
  },
  {
    name: "Sofie",
    image: "/images/testimonials/sofie_20.jpg",
    text: "High-quality feel from branding to effect.",
    stars: 5,
  },
  {
    name: "Thomas",
    image: "/images/testimonials/thomas_52.jpg",
    text: "That subtle purple glow fits my vibe perfectly.",
    stars: 4,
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

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const visibleTestimonials = testimonials.slice(index, index + 3);
  if (visibleTestimonials.length < 3) {
    visibleTestimonials.push(
      ...testimonials.slice(0, 3 - visibleTestimonials.length)
    );
  }

  return (
    <section id="testimonials" className="relative py-24 px-6 max-w-6xl mx-auto text-center">
      <h3 className="text-3xl font-semibold text-ghostwhite mb-12">
        What Our Customers Say
      </h3>

      <div className="grid gap-8 md:grid-cols-3">
        {visibleTestimonials.map((t, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={i + 1}
            className="bg-black/30 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-md"
          >
            <img
              src={t.image}
              alt={t.name}
              className="w-12 h-12 rounded-full mx-auto mb-4 object-cover"
            />
            <div className="text-sm text-text italic mb-4">“{t.text}”</div>
            <div className="text-ghostwhite font-semibold">{t.name}</div>
            <div className="text-primary mt-2">
              {Array.from({ length: t.stars }).map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}