"use client";
import { motion } from "framer-motion";
import { heroData } from "../data/data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 bg-[#020813] overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1542362567-b05503f3f7f4?auto=format&fit=crop&q=80&w=1920" 
          alt="Formula Student Car"
          className="w-full h-full object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020813]/80 via-transparent to-[#020813]/90" />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10 flex flex-col items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-32"
        >
          <motion.a
            href={heroData.ctaLink}
            whileHover={{ scale: 1.05, backgroundColor: "#0f7632" }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-4 bg-[#128a3a] text-white rounded-[32px] text-xl font-bold shadow-2xl transition-all tracking-wide"
          >
            {heroData.ctaText}
          </motion.a>
        </motion.div>
      </div>

      {/* Lightning/Electric Effects (Simulated with Blur) */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[150px] mix-blend-screen animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[150px] mix-blend-screen animate-pulse pointer-events-none delay-700" />
    </section>
  );
}
