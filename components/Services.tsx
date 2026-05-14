"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const services = [
  "Dental Implants",
  "Teeth Replacement",
  "Root Canal",
  "Dental Fillings",
  "Pediatric Dentistry",
  "Preventive Dentistry",
  "Smile Design",
  "Teeth Whitening"
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-secondary relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-semibold tracking-tighter"
          >
            Comprehensive Care
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative p-8 rounded-2xl bg-[#111] border border-white/5 hover:border-accent/30 transition-colors duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CheckCircle2 className="text-accent mb-6 h-8 w-8" />
              <h3 className="text-xl font-medium relative z-10">{service}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
