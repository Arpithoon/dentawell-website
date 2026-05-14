"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    text: "The architectural calm of the clinic instantly removed my anxiety. The procedure was incredibly precise and completely pain-free.",
    name: "Arjun M.",
    role: "Cosmetic Patient"
  },
  {
    text: "Dr. Dhama's approach to pediatric dentistry is unmatched. My children actually look forward to their dental visits now.",
    name: "Priya S.",
    role: "Mother of two"
  },
  {
    text: "State-of-the-art facility with a human touch. The transparency in treatment planning and the technology used is world-class.",
    name: "Rohan V.",
    role: "Implant Patient"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-primary">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-semibold tracking-tighter mb-16 text-center"
        >
          Patient Trust
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-10 rounded-3xl glass border border-white/5 relative"
            >
              <div className="text-accent text-6xl font-serif absolute top-4 left-6 opacity-20">&quot;</div>
              <p className="text-lg text-muted font-inter leading-relaxed relative z-10 mb-8">
                {t.text}
              </p>
              <div>
                <h4 className="font-semibold text-white">{t.name}</h4>
                <p className="text-sm text-muted">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
