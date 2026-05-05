"use client";
import { motion } from "framer-motion";
import { heroData } from "../data/data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-[#020813] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/bg.jpeg" 
          alt="Formula Student Car"
          className="w-full h-full object-cover"
        />
        {/* Subtle gradient overlay to ensure content readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10 flex flex-col items-center justify-end h-full pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.a
            href="/about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-[32px] text-xl font-bold shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all tracking-wide hover:bg-white/20"
          >
            Explore Us
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
