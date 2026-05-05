import { navLinks, contactData } from "../data/data";

export default function Footer() {
  return (
    <footer className="py-20 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <a href="#home" className="flex flex-col mb-6">
              <span className="text-xl font-black italic text-white uppercase tracking-tight">
                crack platoon
              </span>
              <div className="flex h-1 mt-0.5 w-24">
                <div className="bg-green-600 w-1/2"></div>
                <div className="bg-red-600 w-1/2"></div>
              </div>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed max-w-[200px]">
              Bangladesh's first Formula Student team, building electric vehicles for global competitions.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-gray-400 text-sm hover:text-green-500 transition-colors">
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <div className="space-y-4 text-gray-400 text-sm">
              <p className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>{contactData.address}</span>
              </p>
              <p className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8" />
                </svg>
                <span>{contactData.email}</span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Follow Us</h4>
            <div className="flex space-x-4">
              {["facebook", "instagram", "linkedin", "youtube"].map((social) => (
                <a key={social} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-green-600 transition-all border border-white/10">
                  <span className="sr-only">{social}</span>
                  {/* Simplified Icon */}
                  <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Team Crack Platoon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
