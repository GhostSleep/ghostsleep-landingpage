"use client";

import React from "react";
import { motion } from "framer-motion";
import GradientBlur from "./GradientBlur";
import { Instagram, Mail, Twitter, ShoppingCart } from "lucide-react";
import { SiTiktok } from "react-icons/si"; // TikTok-Icon von react-icons

export default function Footer() {
  return (
    <footer className="relative bg-black/90 border-t border-white/10 backdrop-blur-md py-12 px-6 text-text">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 items-center">
        {/* Branding Text */}
        <div className="text-sm text-left">
          <span className="text-ghostwhite font-bold text-lg">GhostSleep™</span>
          <p className="mt-2 text-xs text-white/60">
            Premium sleep formulas for modern lives. Rest deeper. Wake brighter.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex justify-center gap-6 text-sm">
          <a href="#products" className="hover:text-white transition">Products</a>
          <a href="#faq" className="hover:text-white transition">FAQ</a>
          <a href="#certificates" className="hover:text-white transition">Quality</a>
          <a href="#cta" className="hover:text-white transition">Order</a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-end gap-4">
          <a
            href="https://instagram.com/ghostsleep.co"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Instagram size={20} />
          </a>
          <a
            href="https://twitter.com/ghostsleepco"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Twitter size={20} />
          </a>
          <a
            href="https://www.tiktok.com/@ghostsleep.co"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <SiTiktok size={20} />
          </a>
          <a
            href="mailto:contact.ghostsleep@gmail.com"
            className="hover:text-white transition"
          >
            <Mail size={20} />
          </a>
          <a href="#cta" className="hover:text-white transition">
            <ShoppingCart size={20} />
          </a>
        </div>
      </div>

      <div className="mt-10 text-center text-xs text-white/40">
        © {new Date().getFullYear()} GhostSleep™. All rights reserved.
      </div>
    </footer>
  );
}
