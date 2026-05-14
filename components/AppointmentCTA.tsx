"use client";

import { motion } from "framer-motion";

export default function AppointmentCTA() {
  return (
    <section id="book" className="py-32 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-accent/10 via-primary to-primary"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-semibold tracking-tighter mb-6"
            >
              Your Smile.<br/><span className="text-accent text-glow">Perfected.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted font-inter mb-10"
            >
              Experience the future of dentistry. Schedule your consultation today and step into a world of precision care.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex gap-8"
            >
              <div>
                <p className="text-sm text-muted uppercase tracking-wider mb-2">Location</p>
                <p className="font-medium">IP Extension, Delhi</p>
              </div>
              <div>
                <p className="text-sm text-muted uppercase tracking-wider mb-2">Timings</p>
                <p className="font-medium">Mon - Sat, 10 AM - 8 PM</p>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <motion.form 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass p-10 rounded-3xl"
            >
              <h3 className="text-2xl font-semibold mb-8">Request an Appointment</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Full Name</label>
                  <input type="text" className="w-full bg-[#050505]/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Phone Number</label>
                  <input type="tel" className="w-full bg-[#050505]/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Service Required</label>
                  <select className="w-full bg-[#050505]/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none">
                    <option>General Consultation</option>
                    <option>Dental Implants</option>
                    <option>Cosmetic Dentistry</option>
                    <option>Orthodontics</option>
                  </select>
                </div>
                
                <button type="button" className="w-full bg-white text-primary font-semibold rounded-xl py-4 hover:bg-accent transition-colors duration-300 mt-4">
                  Confirm Booking
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
