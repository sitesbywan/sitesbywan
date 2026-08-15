import React from 'react';
import { ArrowRightIcon } from './Icons';

interface HeroProps {
  onStartProject: () => void;
  onScrollDown?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartProject }) => {
  return (
    <section
      id="hero-section"
      className="relative w-full min-h-screen h-[100vh] flex flex-col justify-between overflow-hidden select-none bg-gradient-to-b from-[#101a2c] via-[#0b121e] to-[#06090f]"
    >
      {/* ========================================================================= */}
      {/* 1. BACKGROUND LAYER: Navy-to-black, Dot Grid, Faint Diagonal Growth Line */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Subtle dot-grid texture */}
        <div className="absolute inset-0 bg-dot-grid opacity-30" />
        <div className="absolute inset-0 bg-dot-grid-teal opacity-20" />

        {/* Faint diagonal "growth line" SVG motif echoing the logo arrow mark */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="growthGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2ad6c5" stopOpacity="0.02" />
              <stop offset="45%" stopColor="#2ad6c5" stopOpacity="0.16" />
              <stop offset="90%" stopColor="#2ad6c5" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.6" />
            </linearGradient>

            <linearGradient id="growthAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2ad6c5" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#2ad6c5" stopOpacity="0.0" />
            </linearGradient>

            <filter id="tealGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Area fill under growth line for depth */}
          <path
            d="M-50 920 L 100 840 C 350 780, 550 680, 820 480 C 1050 310, 1220 180, 1420 80 L 1490 80 L 1490 920 Z"
            fill="url(#growthAreaGrad)"
          />

          {/* Secondary faint guide lines */}
          <path
            d="M 50 890 C 400 800, 750 620, 1380 180"
            stroke="#2ad6c5"
            strokeWidth="1"
            strokeDasharray="4 8"
            strokeOpacity="0.12"
          />

          {/* Main Diagonal Growth Line */}
          <path
            d="M -50 920 C 320 820, 640 640, 950 420 C 1140 285, 1290 180, 1420 80"
            stroke="url(#growthGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Growth Line Glowing Dot at the upper-right terminus */}
          <circle
            cx="1420"
            cy="80"
            r="7"
            fill="#2ad6c5"
            filter="url(#tealGlow)"
          />
          <circle
            cx="1420"
            cy="80"
            r="3"
            fill="#ffffff"
          />
        </svg>

        {/* Ambient atmospheric teal soft light blob */}
        <div className="absolute top-1/4 right-5 sm:right-20 w-96 h-96 bg-[#2ad6c5]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#101a2c]/60 rounded-full blur-3xl" />
      </div>

      {/* ========================================================================= */}
      {/* 2. DARK GRADIENT OVERLAY: Heavier at top & bottom, lighter through middle */}
      {/* ========================================================================= */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `linear-gradient(
            to bottom,
            rgba(6, 9, 15, 0.85) 0%,
            rgba(6, 9, 15, 0.45) 15%,
            rgba(16, 26, 44, 0.15) 45%,
            rgba(6, 9, 15, 0.45) 75%,
            rgba(6, 9, 15, 0.95) 100%
          )`,
        }}
      />

      {/* ========================================================================= */}
      {/* 3. HERO CONTENT LAYER: Sitting on top (relative z-10)                     */}
      {/* ========================================================================= */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex-1 flex flex-col justify-between pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-16">
        
        {/* Upper & Middle Section */}
        <div className="flex flex-col justify-center flex-1 my-auto max-w-5xl">
          
          {/* Eyebrow Label: small uppercase, letter-spaced */}
          <div
            id="hero-eyebrow"
            className="text-xs sm:text-sm font-semibold tracking-[0.28em] text-[#2ad6c5] uppercase mb-4 sm:mb-6 leading-snug"
          >
            <span>WEB DESIGN &amp; DEVELOPMENT</span>
          </div>

          {/* Massive bold uppercase headline, 3 lines, left-aligned */}
          <h1
            id="hero-headline"
            className="font-headline font-extrabold uppercase text-white tracking-tight leading-[0.92] sm:leading-[0.90] md:leading-[0.88] text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.75rem]"
          >
            <span className="block">WEBSITES</span>
            <span className="block text-slate-100">BUILT TO GROW</span>
            <span className="block text-white">YOUR BUSINESS.</span>
          </h1>

          {/* Below Headline: Pill-shaped CTA Button */}
          <div className="mt-8 sm:mt-10 md:mt-12 flex items-center">
            <button
              id="hero-cta-button"
              onClick={onStartProject}
              className="group inline-flex items-center gap-4 bg-white text-[#101a2c] pl-7 sm:pl-8 pr-2.5 py-2.5 sm:py-3 rounded-full font-bold text-base sm:text-lg tracking-normal shadow-2xl hover:shadow-[0_0_35px_rgba(42,214,197,0.35)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2ad6c5]/60"
            >
              <span className="font-semibold text-slate-900 group-hover:text-black">
                Start a project
              </span>
              {/* Filled circle with right-arrow icon attached to the right end */}
              <span
                id="hero-cta-arrow-circle"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2ad6c5] text-[#06090f] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-105"
              >
                <ArrowRightIcon size={20} />
              </span>
            </button>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* Bottom of Hero: 2-line supporting description text                   */}
        {/* ===================================================================== */}
        <div
          id="hero-bottom-bar"
          className="w-full flex items-center justify-between gap-6 pt-6 border-t border-white/10"
        >
          <div className="text-xs uppercase tracking-widest text-[#2ad6c5] font-semibold">
            <span>Modern Web Engineering</span>
          </div>

          <div
            id="hero-description"
            className="max-w-md sm:max-w-lg text-right"
          >
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
              Sites By Wan designs and builds fast, mobile-first websites for small businesses across Durban and beyond.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
