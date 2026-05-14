"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDrag = (e: React.MouseEvent<HTMLDivElement> | React.Touch) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  return (
    <section className="py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tighter"
          >
            Clinical Transformations
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-3xl overflow-hidden bg-[#111] border border-white/10 cursor-ew-resize select-none"
            ref={containerRef}
            onMouseMove={handleDrag}
            onTouchMove={(e) => handleDrag(e.touches[0])}
          >
            {/* After Image */}
            <img
              src="/images/after.png"
              alt="After"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Before Image */}
            <div
              className="absolute inset-0 flex items-center justify-center text-white/30 bg-[#050505] border-r border-accent shadow-[2px_0_15px_rgba(142,223,255,0.3)] overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src="/images/before.png"
                alt="Before"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-accent/50 cursor-ew-resize flex items-center justify-center pointer-events-none"
              style={{ left: `calc(${sliderPosition}% - 2px)` }}
            >
              <div className="w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center gap-1 border border-black/10 text-black">
                <div className="w-0.5 h-3 bg-black/30"></div>
                <div className="w-0.5 h-3 bg-black/30"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
