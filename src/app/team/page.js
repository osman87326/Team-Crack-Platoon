"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function TeamPage() {
  const divisions = [
    {
      title: "Mechanical Sub-team",
      desc: "Designing and building every component of our electric formula vehicles with precision.",
    },
    {
      title: "Design Subteam",
      desc: "Creating innovative designs and optimizing vehicle aerodynamics and aesthetics.",
    },
    {
      title: "Electrical Sub-team",
      desc: "Developing advanced electrical systems, power management, and control solutions.",
    },
    {
      title: "Business & PR Team",
      desc: "Securing sponsorships, partnerships, and managing marketing initiatives.",
    },
  ];

  const teams = [
    { name: "Team Captain", role: "Leadership & Strategy" },
    { name: "Chassis Team", role: "Structural Engineering" },
    { name: "Powertrain Team", role: "Electric Systems" },
    { name: "Aerodynamics Team", role: "Performance Optimization" },
    { name: "Electronics Team", role: "Control Systems" },
    { name: "Business Team", role: "Sponsorship & Marketing" },
  ];

  return (
    <main className="relative bg-[#FAFAFA]">
      <div className="bg-black pt-32 pb-16 px-6 text-center text-white border-b border-gray-800">
        <Navbar />
        <h1 className="text-5xl font-black mb-4">Our Team</h1>
        <p className="text-gray-400 text-lg">Meet the passionate engineers, designers, and innovators who bring our vision to life.</p>
      </div>
      
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">Our Divisions</h2>
            <p className="text-gray-500 text-lg">Specialized teams working together to achieve excellence in every aspect of Formula Student.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {divisions.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100"
              >
                <div className="w-12 h-12 bg-[#E6F9EC] rounded-full flex items-center justify-center text-[#00A859] mb-6">
                  <div className="w-5 h-5 border-2 border-current rounded-full" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">Meet Our Teams</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Dedicated individuals working across various disciplines to build world-class electric formula vehicles.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teams.map((team, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100"
              >
                <div className="h-48 bg-gray-200">
                  <img src="https://images.unsplash.com/photo-1547744037-b80bdba1b6f0?auto=format&fit=crop&q=80&w=800" alt={team.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{team.name}</h3>
                  <p className="text-[#00A859] text-sm font-bold">{team.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0a0a0a] text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tight">How to Join the Team</h2>
          <p className="text-gray-400 text-lg mb-10 leading-relaxed">
            Recruitment process is conducted every year with a prior notice on the website and Facebook page.
          </p>
          <a 
            href="https://www.facebook.com/share/1CCxCsE5Cs/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-[#00A859] hover:bg-[#008f4c] text-white rounded-full font-bold shadow-lg shadow-[#00A859]/20 transition-all"
          >
            Visit Our Facebook Page
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
