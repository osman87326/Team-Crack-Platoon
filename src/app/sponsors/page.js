"use client";
import { motion } from "framer-motion";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function SponsorsPage() {
  const partners = [
    {
      level: "Title Sponsor",
      name: "Yamaha",
      desc: "Leading global manufacturer supporting innovation in motorsport.",
    },
    {
      level: "Gold Sponsor",
      name: "ANSYS",
      desc: "Providing cutting-edge engineering simulation software.",
    },
    {
      level: "Gold Sponsor",
      name: "Hoosier Tire",
      desc: "Supplying high-performance racing tires.",
    },
    {
      level: "Academic Partner",
      name: "RUET",
      desc: "Rajshahi University of Engineering and Technology.",
    },
  ];

  const benefits = [
    {
      title: "Brand Visibility",
      desc: "Your logo on our vehicle, team apparel, and promotional materials at international events.",
      icon: "eye",
    },
    {
      title: "Networking",
      desc: "Connect with talented engineering students and industry professionals.",
      icon: "users",
    },
    {
      title: "CSR Impact",
      desc: "Support STEM education and sustainable technology development in Rajshahi.",
      icon: "leaf",
    },
  ];

  return (
    <main className="relative bg-[#FAFAFA]">
      <div className="bg-[#00A859] pt-32 pb-24 px-6 text-center text-white">
        <Navbar />
        <h1 className="text-5xl font-black mb-4">Our Sponsors</h1>
        <p className="text-white/90 text-lg max-w-2xl mx-auto font-medium">Thank you to our amazing partners who make our Formula Student journey possible.</p>
      </div>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">Our Partners</h2>
            <p className="text-gray-500 text-lg">We are grateful for the support of these organizations in our mission to excel.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 text-center flex flex-col items-center justify-center min-h-[250px]"
              >
                <p className="text-[#00A859] text-xs font-bold uppercase tracking-wider mb-3">{partner.level}</p>
                <h3 className="text-2xl font-black text-gray-900 mb-4">{partner.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{partner.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">Why Sponsor Us?</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Partner with Rajshahi's premier Formula Student team and gain valuable exposure.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#FAFAFA] p-8 rounded-2xl border border-gray-100"
              >
                <div className="w-12 h-12 bg-[#E6F9EC] rounded-full flex items-center justify-center text-[#00A859] mb-6">
                  <div className="w-5 h-5 border-2 border-current rounded-full" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-500 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">Sponsorship Packages</h2>
            <p className="text-gray-500 text-lg">Choose a sponsorship level that fits your organization's goals and budget.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#f0f0f0] p-8 rounded-2xl border-t-8 border-yellow-500 shadow-sm">
              <h3 className="text-2xl font-black mb-2">Title Sponsor</h3>
              <p className="text-gray-600 mb-6 font-medium">Premium Visibility</p>
              <ul className="space-y-3 mb-8 text-gray-700 text-sm">
                <li className="flex items-center">✓ Largest logo on car</li>
                <li className="flex items-center">✓ Naming rights</li>
                <li className="flex items-center">✓ VIP event access</li>
              </ul>
              <a href="/about#contact" className="block text-center py-3 bg-yellow-500 text-white font-bold rounded-xl hover:bg-yellow-600">Contact Us</a>
            </div>
            
            <div className="bg-[#f0f0f0] p-8 rounded-2xl border-t-8 border-gray-400 shadow-sm relative -mt-4 mb-4">
              <div className="absolute top-0 right-0 bg-gray-400 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
              <h3 className="text-2xl font-black mb-2">Gold Sponsor</h3>
              <p className="text-gray-600 mb-6 font-medium">High Impact</p>
              <ul className="space-y-3 mb-8 text-gray-700 text-sm">
                <li className="flex items-center">✓ Large logo on car</li>
                <li className="flex items-center">✓ Social media features</li>
                <li className="flex items-center">✓ Team apparel branding</li>
              </ul>
              <a href="/about#contact" className="block text-center py-3 bg-gray-600 text-white font-bold rounded-xl hover:bg-gray-700">Contact Us</a>
            </div>
            
            <div className="bg-[#f0f0f0] p-8 rounded-2xl border-t-8 border-orange-500 shadow-sm">
              <h3 className="text-2xl font-black mb-2">Silver Sponsor</h3>
              <p className="text-gray-600 mb-6 font-medium">Great Value</p>
              <ul className="space-y-3 mb-8 text-gray-700 text-sm">
                <li className="flex items-center">✓ Medium logo on car</li>
                <li className="flex items-center">✓ Website placement</li>
                <li className="flex items-center">✓ Newsletter mention</li>
              </ul>
              <a href="/about#contact" className="block text-center py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600">Contact Us</a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
