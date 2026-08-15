import React from 'react';
import { StrategyIcon, CodeIcon, RocketIcon, ArrowRightIcon } from './Icons';

interface ProcessSectionProps {
  onStartProject: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onStartProject }) => {
  const steps = [
    {
      num: '01',
      title: 'Strategy & Wireframing',
      time: 'Day 1 - 3',
      description: 'We audit your target market, competitors in Durban/SA, and map out a high-converting page architecture designed around your user journey.',
      icon: <StrategyIcon size={24} className="text-[#2ad6c5]" />,
    },
    {
      num: '02',
      title: 'Fast Build & Optimisation',
      time: 'Day 4 - 10',
      description: 'We build your website using modern, clean code with zero bloated templates. Every asset is optimized for lightning-fast sub-second loading.',
      icon: <CodeIcon size={24} className="text-[#2ad6c5]" />,
    },
    {
      num: '03',
      title: 'Testing, Launch & Scale',
      time: 'Day 11 - 14',
      description: 'Full QA testing across iOS, Android, macOS and Windows, Google Search Console indexing, domain hookup, and conversion analytics tracking.',
      icon: <RocketIcon size={24} className="text-[#2ad6c5]" />,
    },
  ];

  return (
    <section id="process" className="py-24 sm:py-32 relative bg-[#06090f]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#2ad6c5] uppercase mb-3">
            OUR 14-DAY SPRINT
          </div>
          <h2 className="font-headline font-bold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            TRANSPARENT, TIMELY &amp;
            <br />
            BUILT FOR GROWTH.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-[#101a2c]/70 border border-slate-800 rounded-3xl p-8 relative flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="font-headline text-3xl font-extrabold text-slate-700">
                    {step.num}
                  </span>
                </div>

                <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#2ad6c5]/10 text-[#2ad6c5] mb-3">
                  {step.time}
                </div>

                <h3 className="font-headline font-bold text-xl text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* About Sites By Wan */}
        <div id="about" className="mt-20 pt-16 border-t border-slate-800/80">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7">
              <div className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#2ad6c5] uppercase mb-3">
                ABOUT SITES BY WAN
              </div>
              <h3 className="font-headline font-bold text-2xl sm:text-4xl text-white tracking-tight leading-snug mb-4">
                Honest, High-Performance Web Development for Growing Businesses.
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                Sites By Wan is an independent web studio founded on a straightforward mission: eliminate clunky, slow templates and build custom, mobile-first websites that generate real phone calls, store orders, and leads for small business owners in Durban and throughout South Africa.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Direct communication, honest turnaround times, transparent pricing, and clean modern engineering — from initial wireframe to launch day and beyond.
              </p>
            </div>

            <div className="md:col-span-5 bg-[#101a2c] border border-slate-700/70 rounded-3xl p-6 sm:p-8">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#2ad6c5] mb-4">
                Core Principles
              </div>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2ad6c5] mt-2 shrink-0" />
                  <span><strong>Zero Template Bloat:</strong> Custom coded with high-speed performance in mind.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2ad6c5] mt-2 shrink-0" />
                  <span><strong>South African Optimized:</strong> Seamless WhatsApp hooks &amp; local payment gateways.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2ad6c5] mt-2 shrink-0" />
                  <span><strong>Direct Founder Access:</strong> You work directly with the developer building your site.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA banner */}
        <div className="mt-16 bg-gradient-to-r from-[#101a2c] via-[#14233c] to-[#101a2c] border border-slate-700/80 rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="font-headline font-bold text-2xl sm:text-3xl text-white mb-2">
              Ready to build a website that actually grows your business?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl">
              Get an honest estimate and free wireframe consultation within 24 hours.
            </p>
          </div>
          <button
            onClick={onStartProject}
            className="shrink-0 px-8 py-4 rounded-full bg-white text-[#101a2c] font-bold text-base hover:bg-[#2ad6c5] hover:text-[#06090f] transition-all duration-300 flex items-center gap-3 shadow-xl"
          >
            <span>Start a project</span>
            <div className="w-7 h-7 rounded-full bg-[#101a2c] text-white flex items-center justify-center">
              <ArrowRightIcon size={14} />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
