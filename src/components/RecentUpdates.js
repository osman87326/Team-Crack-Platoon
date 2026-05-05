"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function RecentUpdates() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Recent Updates</h2>
          <p className="text-gray-500 text-lg">Stay informed about our latest achievements and upcoming events.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#E6F9EC] rounded-[32px] p-8 md:p-12 relative overflow-hidden"
        >
          <div className="flex items-start gap-6">
            <div className="w-14 h-14 bg-[#00A859] rounded-2xl flex items-center justify-center text-white flex-shrink-0 mt-1 shadow-lg shadow-[#00A859]/30">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">FSAE Japan 2027</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We are excited to announce that Team Crack Platoon will be participating in the Formula SAE Japan 2027 competition in August 2027. This prestigious event will showcase our latest electric vehicle innovation on an international stage.
              </p>
              
              <div className="flex items-center text-[#00A859] font-bold text-sm mb-8 bg-[#00A859]/10 inline-flex px-4 py-2 rounded-full">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                August 2027 • Japan
              </div>

              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-green-100">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#E6F9EC] rounded-full flex items-center justify-center text-[#00A859] flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Join Our Journey as a Sponsor</h4>
                    <p className="text-gray-600 mb-4 text-[15px]">
                      Support Team Crack Platoon in representing Rajshahi at FSAE Japan 2027. Your sponsorship will help us achieve excellence on the global stage.
                    </p>
                    <Link href="/sponsors" className="inline-flex items-center text-[#00A859] font-bold hover:gap-2 transition-all">
                      Contact Us <span className="ml-2">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
