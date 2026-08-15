import React, { useState } from 'react';
import { ArrowRightIcon, ChevronDownIcon } from './Icons';

interface FaqSectionProps {
  onStartProject: () => void;
}

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'Why do small businesses need a custom, mobile-first website?',
    answer:
      'Over 75% of internet traffic in South Africa comes from mobile smartphones. Generic site builders and heavy WordPress templates load slowly on mobile data, losing potential customers before the page even renders. We hand-code lightweight, high-performance websites that load in under 1 second, rank higher on Google, and convert visitors into clients.',
  },
  {
    question: 'How fast can our business website go live?',
    answer:
      'Our signature sprint workflow gets your full custom website designed, developed, QA-tested, indexed on Google, and live in just 14 days (or 3–5 days for single landing pages), with clear milestone communication every step of the way.',
  },
  {
    question: 'Can you integrate WhatsApp and South African payment gateways?',
    answer:
      'Yes. Every website we build includes direct WhatsApp chat triggers—the highest-converting lead channel in South Africa. For online stores and invoices, we integrate local payment gateways including PayFast, Yoco, Ozow, and Paystack.',
  },
  {
    question: 'Will my website rank on Google search?',
    answer:
      'Every project includes built-in on-page SEO, schema structured data, fast Core Web Vitals optimization, and Google Search Console indexing to help your business get found by customers searching for your services.',
  },
  {
    question: 'Where are you based, and who do you work with?',
    answer:
      'We are based in Durban, KwaZulu-Natal, and work with ambitious small businesses, contractors, and growing brands both locally in Durban and nationwide across South Africa.',
  },
  {
    question: 'What ongoing maintenance and hosting support do you provide?',
    answer:
      'We offer high-speed cloud hosting, custom domain configuration, SSL security certificates, regular backups, uptime monitoring, and ongoing monthly updates so your digital storefront always runs smoothly.',
  },
];

export const FaqSection: React.FC<FaqSectionProps> = ({ onStartProject }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-24 sm:py-32 bg-[#06090f] relative overflow-hidden border-t border-slate-900">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#2ad6c5]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#2ad6c5] text-xs font-semibold uppercase tracking-widest mb-4">
            <span>FAQ</span>
          </div>
          <h2 className="font-headline font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Clear, transparent answers about our web design process, pricing, turnaround times, and local SEO.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-800 bg-[#0d1424]/90 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2ad6c5]"
                  aria-expanded={isOpen}
                >
                  <span className="font-headline font-bold text-base sm:text-lg text-white">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-300 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#2ad6c5] text-[#06090f]' : ''
                    }`}
                  >
                    <ChevronDownIcon size={18} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-800/60">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Callout & Internal Linking */}
        <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-[#101a2c] to-[#182640] border border-white/10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div>
            <h3 className="font-headline font-bold text-xl text-white mb-2">
              Ready to start your new website?
            </h3>
            <p className="text-slate-300 text-sm">
              Get a free consultation and project scope for your business.
            </p>
            <div className="flex flex-wrap gap-4 mt-3 text-xs text-[#2ad6c5]">
              <a href="#hero-section" className="hover:underline font-medium">
                &larr; Back to Top
              </a>
              <span className="text-slate-600">•</span>
              <a href="#services" className="hover:underline font-medium">
                Services &amp; Pricing
              </a>
              <span className="text-slate-600">•</span>
              <a href="#process" className="hover:underline font-medium">
                14-Day Process
              </a>
            </div>
          </div>
          <button
            onClick={onStartProject}
            className="px-6 py-3 rounded-full bg-[#2ad6c5] text-[#06090f] font-bold text-sm hover:bg-white transition-all duration-200 shrink-0 inline-flex items-center gap-2 shadow-lg"
          >
            <span>Get Free Quote</span>
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
