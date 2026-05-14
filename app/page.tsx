"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import Navbar from "@/components/Navbar";
import HeroSequence from "@/components/HeroSequence";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import Technology from "@/components/Technology";
import DoctorSpotlight from "@/components/DoctorSpotlight";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Testimonials from "@/components/Testimonials";
import AppointmentCTA from "@/components/AppointmentCTA";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-primary text-white min-h-screen">
      <Navbar />
      <HeroSequence />
      <Philosophy />
      <Services />
      <Technology />
      <DoctorSpotlight />
      <BeforeAfterSlider />
      <Testimonials />
      <AppointmentCTA />
      <Footer />
    </main>
  );
}
