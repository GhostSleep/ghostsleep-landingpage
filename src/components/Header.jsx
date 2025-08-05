import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GradientBlur from "./GradientBlur";

const sections = [
  "hero",
  "products",
  "benefits",
  "casestudy",
  "visuals",
  "certificates",
  "faq",
  "cta",
];

export default function Header() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      setScrolled(scrollPos > 40);

      for (let id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActive(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md border-b border-white/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center text-sm text-text">
        {/* Logo */}
        <a
          href="#hero"
          className="text-ghostwhite font-bold text-lg tracking-wide hover:text-primary transition"
        >
          GhostSleep
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {sections.map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className={`transition duration-200 hover:text-ghostwhite ${
                active === section ? "text-ghostwhite" : "text-text"
              }`}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </a>
          ))}
        </nav>

        {/* Mobile Burger */}
        <button
          className="md:hidden text-ghostwhite focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="w-6 h-0.5 bg-ghostwhite mb-1" />
          <div className="w-6 h-0.5 bg-ghostwhite mb-1" />
          <div className="w-6 h-0.5 bg-ghostwhite" />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-white/10 py-4 px-6 text-sm text-text space-y-3">
          {sections.map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className={`block ${
                active === section ? "text-ghostwhite" : "text-text"
              } hover:text-ghostwhite transition`}
              onClick={() => setIsOpen(false)}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </a>
          ))}
        </div>
      )}
    </motion.header>
  );
}
