"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function JoinJourneyBanner() {
  return (
    <section className="py-20 bg-[#00A859] text-white">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
            Join Us on Our Journey
          </h2>
          <p className="text-xl md:text-2xl font-medium mb-10 max-w-2xl mx-auto">
            Whether you're a potential sponsor, team member, or supporter, we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/about#contact"
              className="inline-flex justify-center items-center px-8 py-4 bg-white text-[#00A859] font-bold rounded-full hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/sponsors"
              className="inline-flex justify-center items-center px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors"
            >
              Become a Sponsor
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
