import React, { useState, useEffect } from 'react';
import { MenuIcon, CloseIcon, ArrowUpRightIcon } from './Icons';
import { NavLink } from '../types';
import { Logo } from './Logo';

interface NavbarProps {
  onOpenContact: () => void;
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#hero-section' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq-section' },
  { label: 'Contact Us', href: '#main-footer' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger solid background when user scrolls down
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href === '#' || href === '#hero-section' || href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white text-[#101a2c] shadow-lg py-3.5 sm:py-4 border-b border-slate-200/80'
            : 'bg-transparent text-white py-5 sm:py-7 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex items-center justify-between">
          {/* Official Logo on the Left */}
          <a
            id="nav-logo"
            href="#"
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2ad6c5] rounded-lg py-1 px-1"
          >
            <Logo isLight={isScrolled} iconSize={32} />
          </a>

          {/* Links Center-Right (Desktop) */}
          <nav id="desktop-nav-menu" className="hidden md:flex items-center space-x-7 lg:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`text-sm font-medium tracking-normal transition-colors duration-200 hover:text-[#2ad6c5] ${
                  isScrolled ? 'text-slate-700' : 'text-slate-200 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Single Pill CTA Top-Right & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              id="nav-cta-button"
              onClick={onOpenContact}
              className={`hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-semibold tracking-normal transition-all duration-200 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2ad6c5] hover:scale-105 active:scale-95 ${
                isScrolled
                  ? 'bg-[#101a2c] text-white hover:bg-[#182640]'
                  : 'bg-white text-[#101a2c] hover:bg-slate-100 hover:shadow-lg'
              }`}
            >
              Start a project
            </button>

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className={`md:hidden p-2 rounded-full transition-colors ${
                isScrolled
                  ? 'text-[#101a2c] hover:bg-slate-100'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-panel"
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md md:hidden pt-24 px-6 pb-10 flex flex-col justify-between"
        >
          <div className="bg-[#101a2c] border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col space-y-4">
            <div className="text-xs uppercase tracking-widest text-[#2ad6c5] font-semibold mb-2">
              Navigation
            </div>
            {navLinks.map((link) => (
              <a
                key={link.label}
                id={`mobile-nav-link-${link.label.toLowerCase()}`}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="text-lg font-medium text-slate-100 hover:text-[#2ad6c5] py-2 border-b border-slate-800 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRightIcon size={18} className="text-[#2ad6c5]" />
              </a>
            ))}

            <div className="pt-4">
              <button
                id="mobile-menu-cta"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full py-3.5 rounded-full bg-white text-[#101a2c] font-bold text-center tracking-normal hover:bg-[#2ad6c5] hover:text-[#06090f] transition-colors"
              >
                Contact us
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
