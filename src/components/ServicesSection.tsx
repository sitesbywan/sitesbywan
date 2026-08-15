import React from 'react';
import { LayoutIcon, ShoppingBagIcon, SearchIcon, CheckCircleIcon, ArrowRightIcon } from './Icons';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onStartProject: () => void;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'custom-web',
    title: 'Custom Web Design',
    tagline: 'Tailored for conversions & brand authority',
    description:
      'We craft bespoke, mobile-first websites from scratch with clean code, lightning-fast animations, and zero template bloat.',
    features: [
      'Responsive on all mobile screens',
      'Engineered for Core Web Vitals (99+ score)',
      'Clean Space Grotesk & modern typography',
      'Integrated contact & inquiry capture',
    ],
    icon: 'layout',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Platforms',
    tagline: 'Sell effortlessly to Durban & worldwide',
    description:
      'High-converting online stores built with seamless payment gateways (PayFast, Ozow, Stripe), automated order tracking, and mobile checkout.',
    features: [
      'Fast 1-click mobile checkout flows',
      'Inventory & order management',
      'Local South African payment gateways',
      'Abandoned cart recovery systems',
    ],
    icon: 'shopping-bag',
  },
  {
    id: 'seo-growth',
    title: 'SEO & Performance Growth',
    tagline: 'Get found on Google when customers search',
    description:
      'Local Durban SEO structuring, technical schema markup, and speed tuning so your website outranks competitors and drives actual paying customers.',
    features: [
      'Local Durban Google Maps & business indexing',
      'Structured metadata & schema markup',
      'Image compression & CDN deployment',
      'Monthly analytics & conversion reporting',
    ],
    icon: 'search',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onStartProject }) => {
  return (
    <section id="services" className="py-24 sm:py-32 relative bg-[#06090f]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#2ad6c5]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#2ad6c5] uppercase mb-3">
              WHAT WE BUILD
            </div>
            <h2 className="font-headline font-bold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              ENGINEERED FOR SPEED,
              <br />
              DESIGNED TO CONVERT.
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-md">
            Every site we build is engineered specifically for South African small businesses looking to outshine generic competitors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              className="bg-[#101a2c]/60 border border-slate-800 rounded-3xl p-8 hover:border-[#2ad6c5]/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#2ad6c5] mb-6 group-hover:bg-[#2ad6c5] group-hover:text-[#06090f] transition-all duration-300">
                  {index === 0 && <LayoutIcon size={24} />}
                  {index === 1 && <ShoppingBagIcon size={24} />}
                  {index === 2 && <SearchIcon size={24} />}
                </div>
                <h3 className="font-headline font-bold text-xl sm:text-2xl text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-xs font-medium text-[#2ad6c5] uppercase tracking-wider mb-4">
                  {service.tagline}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2.5 mb-8">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircleIcon size={16} className="text-[#2ad6c5] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onStartProject}
                className="w-full py-3 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white hover:text-[#101a2c] flex items-center justify-center gap-2 transition-all duration-200 group-hover:border-white"
              >
                <span>Select Package</span>
                <ArrowRightIcon size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
