"use client";

import { motion } from "framer-motion";

export default function DoctorSpotlight() {
  return (
    <section id="doctor" className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:w-5/12 w-full aspect-[4/5] rounded-3xl bg-[#0D0D0D] border border-white/10 relative overflow-hidden"
          >
            <img
              src="/images/pallavi.jpg"
              alt="Dr. Pallavi Dhama"
              className="absolute inset-0 w-full h-full object-cover rounded-3xl"
            />
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-primary to-transparent"></div>
          </motion.div>

          <div className="md:w-7/12">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-accent text-sm font-bold tracking-widest uppercase mb-4"
            >
              Lead Specialist
            </motion.h3>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-6xl font-semibold tracking-tighter mb-6"
            >
              Dr. Pallavi Dhama
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-muted font-inter leading-relaxed mb-8 max-w-2xl"
            >
              With over 17 years of clinical experience, Dr. Dhama specializes in pediatric
              and preventive dentistry. Her philosophy centers on building lifelong patient trust
              through meticulous, pain-free treatments and compassionate care.
            </motion.p>

            <div className="flex gap-8">
              <div className="flex flex-col">
                <span className="text-4xl font-semibold">17+</span>
                <span className="text-sm text-muted uppercase tracking-wider mt-2">Years Exp.</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-semibold text-accent">10k+</span>
                <span className="text-sm text-muted uppercase tracking-wider mt-2">Smiles Fixed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
