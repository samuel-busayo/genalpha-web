import Link from "next/link";
import Image from "next/image";

export function MarketingFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-brand-blue text-white pt-16 pb-8 overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-container/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-[1600px] mx-auto px-margin relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg mb-12">
          {/* Brand Info */}
          <div className="space-y-6 col-span-1 lg:col-span-1">
            <div className="w-[180px]">
              <Link href="/" className="inline-block">
                <Image 
                  src="/images/logo-rectangle.webp" 
                  alt="GenAlpha EdTech" 
                  width={180} 
                  height={48} 
                  className="h-8 w-auto object-contain brightness-0 invert" 
                />
              </Link>
              <p className="text-white/60 text-sm leading-relaxed text-left mt-4">
                Powering the next generation of smart schools across Africa with intelligent digital ecosystems and hands-on tech education.
              </p>
            </div>
          </div>

          {/* Right Section: Solutions, Company, Contact */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
              {/* Solutions */}
              <div>
                <h4 className="font-display text-base text-secondary-container mb-4 font-black uppercase tracking-wider">Solutions</h4>
                <ul className="space-y-3">
                  <li><Link href="/products#schmgtportal" className="text-white/60 hover:text-secondary-container transition-colors text-sm">School Suite</Link></li>
                  <li><Link href="/products#assessment" className="text-white/60 hover:text-secondary-container transition-colors text-sm">CBT Platform</Link></li>
                  <li><Link href="/products#attendance" className="text-white/60 hover:text-secondary-container transition-colors text-sm">Attendance App</Link></li>
                  <li><Link href="/#stem-labs" className="text-white/60 hover:text-secondary-container transition-colors text-sm">STEM & Robotics</Link></li>
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="font-display text-base text-secondary-container mb-4 font-black uppercase tracking-wider">Company</h4>
                <ul className="space-y-3">
                  <li><Link href="/about" className="text-white/60 hover:text-secondary-container transition-colors text-sm">About Us</Link></li>
                  <li><Link href="/contact" className="text-white/60 hover:text-secondary-container transition-colors text-sm">Contact</Link></li>
                  <li><Link href="/contact" className="text-white/60 hover:text-secondary-container transition-colors text-sm">Support</Link></li>
                </ul>
              </div>

              {/* Contact */}
              <div className="space-y-6">
                <h4 className="font-display text-base text-secondary-container mb-4 font-black uppercase tracking-wider">Get in Touch</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 group">
                    <span className="material-symbols-outlined text-secondary-container text-base group-hover:scale-110 transition-transform">mail</span>
                    <a href="mailto:genalphaedtechltd@gmail.com" className="text-white/60 hover:text-white transition-colors text-sm">genalphaedtechltd@gmail.com</a>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <span className="material-symbols-outlined text-secondary-container text-base group-hover:scale-110 transition-transform mt-0.5">call</span>
                    <div className="flex flex-col gap-1">
                      <a href="tel:08096048157" className="text-white/60 hover:text-white transition-colors text-sm">08096048157</a>
                      <a href="tel:09164395209" className="text-white/60 hover:text-white transition-colors text-sm">09164395209</a>
                      <a href="tel:07026650537" className="text-white/60 hover:text-white transition-colors text-sm">07026650537</a>
                      <a href="tel:18258830928" className="text-white/60 hover:text-white transition-colors text-sm">+1 (825) 883 0928</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <span className="material-symbols-outlined text-secondary-container text-base group-hover:scale-110 transition-transform mt-0.5">location_on</span>
                    <div className="flex flex-col gap-1">
                      <span className="text-white/60 text-sm">Nigeria (HQ)</span>
                      <span className="text-white/60 text-sm">Calgary, Alberta, CA</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="space-y-2 text-center md:text-left">
            <p className="text-secondary-container/40 text-[10px] font-bold tracking-widest uppercase">
              © {currentYear} GenAlpha EdTech Solution Ltd — RC 9535089
            </p>
            <p className="text-secondary-container/20 text-[9px] font-bold tracking-widest uppercase">
              A Private Company Limited by Shares registered in Nigeria.
            </p>
          </div>
          <div className="flex gap-3">
            {/* Instagram */}
            <a href="https://instagram.com/genalphaedtech" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-secondary-container hover:text-brand-blue hover:border-secondary-container transition-all group" title="Instagram">
              <svg className="w-4 h-4 fill-white/60 group-hover:fill-brand-blue" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            {/* X (Twitter) */}
            <a href="https://x.com/genalphaedtech" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-secondary-container hover:text-brand-blue hover:border-secondary-container transition-all group" title="X (Twitter)">
              <svg className="w-3 h-3 fill-white/60 group-hover:fill-brand-blue" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* Facebook */}
            <a href="https://web.facebook.com/profile.php?id=61589435770339" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-secondary-container hover:text-brand-blue hover:border-secondary-container transition-all group" title="Facebook">
              <svg className="w-4 h-4 fill-white/60 group-hover:fill-brand-blue" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
            </a>
            {/* TikTok */}
            <a href="https://tiktok.com/@genalphaedtech" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-secondary-container hover:text-brand-blue hover:border-secondary-container transition-all group" title="TikTok">
              <svg className="w-3.5 h-3.5 fill-white/60 group-hover:fill-brand-blue" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1 .05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
