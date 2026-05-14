"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-[#050505]/80 backdrop-blur-xl border-white/10 py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-colors duration-500">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2c-4.418 0-8 3.582-8 8 0 4.135 4.545 10.745 7.07 13.568.497.553 1.363.553 1.86 0 C15.455 20.745 20 14.135 20 10c0-4.418-3.582-8-8-8z" />
              <path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
            </svg>
          </div>
          <span className="text-xl font-medium tracking-tight">DentaWell</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          <a href="#philosophy" className="hover:text-white transition-colors">Philosophy</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#technology" className="hover:text-white transition-colors">Technology</a>
          <a href="#doctor" className="hover:text-white transition-colors">Doctor</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
            <Phone size={16} />
            <span>Call Now</span>
          </button>
          <a
            href="#book"
            className="bg-white text-primary px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-accent hover:shadow-[0_0_20px_rgba(142,223,255,0.4)] transition-all duration-300 transform hover:scale-105"
          >
            Book Appointment
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
