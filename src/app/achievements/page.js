"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AchievementsPage() {
  const stats = [
    { value: "10+", label: "International Competitions" },
    { value: "5+", label: "Countries Visited" },
    { value: "15+", label: "Awards & Recognition" },
    { value: "100+", label: "Projects Completed" },
  ];

  const journey = [
    {
      year: "2025",
      title: "Formula Student Germany",
      desc: "Successfully competed in one of the world's most prestigious Formula Student events.",
      icon: "trophy",
      color: "bg-yellow-500",
    },
    {
      year: "2024",
      title: "Best Newcomer Award",
      desc: "Recognized for outstanding debut performance at Formula Student UK.",
      icon: "award",
      color: "bg-blue-500",
    },
    {
      year: "2024",
      title: "Design Excellence",
      desc: "Achieved top marks in design presentation and engineering documentation.",
      icon: "medal",
      color: "bg-green-500",
    },
    {
      year: "2023",
      title: "First Electric Vehicle",
      desc: "Successfully built and tested Rajshahi's first Formula Student electric vehicle.",
      icon: "star",
      color: "bg-purple-500",
    },
  ];

  const highlights = [
    {
      title: "Formula Student Germany",
      location: "Hockenheimring",
      desc: "Europe's largest engineering competition with 115+ teams.",
    },
    {
      title: "Formula Student UK",
      location: "Silverstone Circuit",
      desc: "The original and most prestigious Formula Student event.",
    },
    {
      title: "Formula Student Austria",
      location: "Red Bull Ring",
      desc: "Competing at one of the most iconic racing circuits.",
    },
  ];

  return (
    <main className="relative bg-[#FAFAFA]">
      <div className="bg-black">
        <Navbar />
      </div>
      
      <div className="pt-32 pb-20 bg-white shadow-sm">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <h3 className="text-4xl md:text-5xl font-black text-[#00A859] mb-2">{stat.value}</h3>
                <p className="text-gray-500 font-medium text-sm md:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">Journey of Excellence</h2>
            <p className="text-gray-500 text-lg">From our inception to becoming a leading Formula Student team in South Asia.</p>
          </div>

          <div className="space-y-6">
            {journey.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-start gap-6"
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1 ${item.color}`}>
                  {/* Icon placeholder */}
                  <div className="w-6 h-6 bg-white/30 rounded-sm"></div>
                </div>
                <div>
                  <span className="text-sm font-bold text-[#00A859] mb-1 block">{item.year}</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0a0a0a] text-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tight">Competition Highlights</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Our team has represented Rajshahi at prestigious Formula Student events worldwide.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#111] border border-gray-800 p-8 rounded-2xl hover:border-gray-700 transition-all"
              >
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-[#00A859] text-sm font-bold mb-4">{item.location}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
             <Link href="/sponsors" className="inline-block px-10 py-4 bg-[#00A859] hover:bg-[#008f4c] text-white rounded-xl text-lg font-bold shadow-lg shadow-[#00A859]/20 transition-all">
                Become a Sponsor
             </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
