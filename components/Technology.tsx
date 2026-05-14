"use client";

import { motion } from "framer-motion";

export default function Technology() {
  return (
    <section id="technology" className="py-32 bg-primary">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-semibold tracking-tighter mb-6"
            >
              The Future of <br /><span className="text-muted">Dental Tech.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-lg text-muted mb-10 leading-relaxed font-inter"
            >
              We employ state-of-the-art diagnostic and surgical equipment to ensure
              unmatched precision, faster recovery times, and complete safety.
            </motion.p>

            <div className="space-y-6">
              {[
                "Class B Autoclave Sterilization",
                "3D CBCT Imaging",
                "Laser Dentistry",
                "Intraoral Scanners"
              ].map((tech, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + (i * 0.1) }}
                  className="flex items-center gap-4 border-b border-white/10 pb-4"
                >
                  <div className="w-2 h-2 rounded-full bg-accent text-glow"></div>
                  <span className="text-xl font-medium tracking-tight">{tech}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="aspect-square rounded-3xl bg-[#0D0D0D] border border-white/10 relative overflow-hidden flex items-center justify-center group"
            >
              <img
                src="/images/diagram.png.jpg"
                alt="Dental Technology"
                className="absolute inset-0 w-full h-full object-cover rounded-3xl"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
