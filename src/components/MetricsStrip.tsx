import React from 'react';
import { BoltIcon, SmartphoneIcon, ClockIcon, MapPinIcon } from './Icons';
import { MetricItem } from '../types';

export const metricsData: (MetricItem & { icon: React.ReactNode })[] = [
  {
    id: 'pagespeed',
    value: '99+',
    label: 'Mobile PageSpeed',
    description: 'Ultra-fast load times engineered for maximum conversions and SEO rank',
    icon: <BoltIcon size={20} className="text-[#2ad6c5]" />,
  },
  {
    id: 'mobile-first',
    value: '100%',
    label: 'Mobile-First Design',
    description: 'Custom UI scaled pixel-perfect for smartphones, tablets & desktops',
    icon: <SmartphoneIcon size={20} className="text-[#2ad6c5]" />,
  },
  {
    id: 'turnaround',
    value: '14 Days',
    label: 'Avg. Turnaround',
    description: 'Rapid, agile sprints to get your business online and generating leads fast',
    icon: <ClockIcon size={20} className="text-[#2ad6c5]" />,
  },
  {
    id: 'location',
    value: 'Durban & Beyond',
    label: 'Local & Global Reach',
    description: 'Dedicated personal communication and long-term technical support',
    icon: <MapPinIcon size={20} className="text-[#2ad6c5]" />,
  },
];

export const MetricsStrip: React.FC = () => {
  return (
    <section
      id="metrics-section"
      className="relative z-20 -mt-10 sm:-mt-14 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12"
    >
      <div className="bg-[#101a2c]/95 backdrop-blur-xl border border-slate-700/60 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
          {metricsData.map((item, idx) => (
            <div
              key={item.id}
              className={`flex flex-col justify-between ${
                idx !== 0 ? 'pt-6 sm:pt-0 sm:pl-6 lg:pl-8' : ''
              }`}
            >
              <div>
                {/* Icon Container with consistent top placement and padding */}
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#2ad6c5] mb-5">
                  {item.icon}
                </div>

                {/* Big Metric Value */}
                <div className="font-headline font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight mb-2">
                  {item.value}
                </div>

                {/* Metric Label */}
                <h3 className="text-xs sm:text-sm font-semibold text-[#2ad6c5] uppercase tracking-wider mb-2">
                  {item.label}
                </h3>
              </div>

              {/* Metric Description */}
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
