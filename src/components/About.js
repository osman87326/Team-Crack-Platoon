"use client";
import { motion } from "framer-motion";
import { aboutData } from "../data/data";

export default function About() {
  return (
    <>
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-[3rem] font-bold text-black mb-8 tracking-tight">
                {aboutData.title}
              </h2>
              <div className="space-y-6 text-[#4a5568] text-lg leading-[1.8] max-w-[500px]">
                <p>
                  Team Crack Platoon is Bangladesh's first and pioneering Formula Student team, established to push the boundaries of automotive engineering and innovation.
                </p>
                <p>
                  We design, build, and race high-performance electric formula vehicles, competing in prestigious international Formula Student competitions around the world.
                </p>
              </div>
              
              <motion.a
                href="#story"
                className="inline-flex items-center text-[#00A859] font-bold text-lg mt-8 hover:opacity-80 transition-all"
              >
                Learn More <span className="ml-2 font-normal">→</span>
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white p-6 border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1547744037-b80bdba1b6f0?auto=format&fit=crop&q=80&w=1200"
                  alt="Formula Student Car"
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="story" className="py-24 bg-[#FAFAFA] overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-[3rem] font-bold text-black mb-8 tracking-tight">
                {aboutData.storyTitle}
              </h2>
              <div className="space-y-6 text-[#4a5568] text-lg leading-[1.8] max-w-[540px]">
                <p>
                  Founded with a vision to revolutionize automotive engineering education in Bangladesh, Team Crack Platoon emerged as the nation's first Formula Student team.
                </p>
                <p>
                  We are a group of passionate engineering students from Rajshahi University of Engineering and Technology (RUET) who share a common dream: to design, build, and race electric formula vehicles on the world stage.
                </p>
                <p>
                  Since our inception, we have competed in prestigious international Formula Student competitions, gaining invaluable experience and putting Rajshahi on the global motorsport engineering map.
                </p>
                <p>
                  Our team represents the spirit of innovation, dedication, and excellence that defines the next generation of engineers from Rajshahi.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white p-6 border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1547744037-b80bdba1b6f0?auto=format&fit=crop&q=80&w=1200"
                  alt="Formula Student Car"
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
