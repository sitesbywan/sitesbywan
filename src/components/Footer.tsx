import React from 'react';
import { navLinks } from './Navbar';
import { Logo } from './Logo';
import { MailIcon, MapPinIcon, WhatsAppIcon, ArrowUpIcon } from './Icons';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#06090f] text-slate-400 border-t border-slate-800/90 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <Logo isLight={false} iconSize={32} />
            </div>
            <p className="text-sm text-slate-400 max-w-sm mb-6 leading-relaxed">
              Sites By Wan designs and builds fast, mobile-first websites for small businesses across Durban and beyond. Built for growth, powered by modern engineering.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <MapPinIcon size={16} className="text-[#2ad6c5] shrink-0" />
              <span>Durban, KwaZulu-Natal &amp; Nationwide (South Africa)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline font-bold text-sm text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.href === '#' || link.href === '#hero-section' || link.href === '#top') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        const target = document.querySelector(link.href);
                        if (target) target.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="hover:text-[#2ad6c5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Inquiries */}
          <div>
            <h4 className="font-headline font-bold text-sm text-white uppercase tracking-wider mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button
                  onClick={onOpenContact}
                  className="text-[#2ad6c5] hover:underline font-semibold text-left"
                >
                  Start a Project Inquiry &rarr;
                </button>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <MailIcon size={16} className="text-[#2ad6c5] shrink-0" />
                <a href="mailto:hello@sitesbywan.co.za" className="hover:text-[#2ad6c5] transition-colors">
                  hello@sitesbywan.co.za
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-300">
                <a
                  href="https://wa.me/27614491198"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-[#25D366] transition-colors group"
                >
                  <WhatsAppIcon size={16} className="text-[#25D366] shrink-0 group-hover:scale-110 transition-transform" />
                  <span>+27 61 449 1198</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Sites By Wan. All rights reserved. Durban, South Africa.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-slate-400 hover:text-[#2ad6c5] transition-colors group"
          >
            <span>Back to top</span>
            <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#2ad6c5]/20">
              <ArrowUpIcon size={12} className="group-hover:text-[#2ad6c5]" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
