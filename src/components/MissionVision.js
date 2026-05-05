"use client";
import { motion } from "framer-motion";
import { missionVision } from "../data/data";

export default function MissionVision() {
  return (
    <section className="py-24 bg-[#FAFAFA]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-8">
          {missionVision.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-[#00A859] mb-4">{item.title}</h3>
              <p className="text-[#4a5568] text-[15px] leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
