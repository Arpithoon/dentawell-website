"use client";

import { motion } from "framer-motion";

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-32 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,_var(--tw-gradient-stops))] from-accent/5 via-primary to-primary opacity-50"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-6xl font-semibold tracking-tighter mb-8"
          >
            A new standard in <span className="text-accent text-glow">dental excellence.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted font-inter leading-relaxed"
          >
            We believe that a visit to the dentist should be a calm, restorative experience. 
            By merging cutting-edge architectural design with advanced clinical technology, 
            we&apos;ve created an environment where precision meets absolute comfort.
          </motion.p>
          
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Precision Tech", desc: "Microscope-enhanced diagnostics for flawless accuracy." },
              { title: "Pain-Free", desc: "Advanced anesthesia and gentle techniques." },
              { title: "Sterile", desc: "Hospital-grade sterilization protocols." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 + (i * 0.1) }}
                className="p-8 rounded-2xl glass-card text-left"
              >
                <h3 className="text-xl font-medium mb-3">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
