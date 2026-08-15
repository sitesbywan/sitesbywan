import React, { useState } from 'react';
import { CloseIcon, CheckCircleIcon, ArrowRightIcon, WhatsAppIcon } from './Icons';
import { ProjectInquiry } from '../types';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  defaultService = 'Custom Web Design',
}) => {
  const [formData, setFormData] = useState<ProjectInquiry>({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    serviceType: defaultService,
    budgetRange: 'R8,000 - R15,000',
    timeline: 'Within 2 weeks',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-[#101a2c] border border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-2xl my-8 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <CloseIcon size={20} />
        </button>

        {submitted ? (
          <div className="text-center py-12 px-4">
            <div className="w-16 h-16 rounded-full bg-[#2ad6c5]/20 border border-[#2ad6c5]/40 flex items-center justify-center mx-auto mb-6 text-[#2ad6c5]">
              <CheckCircleIcon size={36} />
            </div>
            <h3 className="font-headline font-bold text-2xl sm:text-3xl text-white mb-3">
              Inquiry Received!
            </h3>
            <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto mb-8">
              Thank you, {formData.name || 'there'}. We have received your project details. Mzwandile from Sites By Wan will review your specs and contact you within 24 hours.
            </p>
            <button
              onClick={handleReset}
              className="px-8 py-3 rounded-full bg-[#2ad6c5] text-[#06090f] font-bold text-sm hover:bg-white transition-colors"
            >
              Back to Website
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <div className="text-xs font-semibold tracking-[0.25em] text-[#2ad6c5] uppercase mb-2">
                LET'S TALK
              </div>
              <h2 className="font-headline font-bold text-2xl sm:text-3xl text-white">
                Start Your Website Project
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Tell us about your business goals and get a custom quote and roadmap.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Haalandiana Guardiola"
                    className="w-full bg-[#06090f] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2ad6c5]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.co.za"
                    className="w-full bg-[#06090f] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2ad6c5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+27 61 449 1198"
                    className="w-full bg-[#06090f] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2ad6c5]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Company / Business Name
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. Coastal Cafe Durban"
                    className="w-full bg-[#06090f] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2ad6c5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Service Needed
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full bg-[#06090f] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#2ad6c5]"
                  >
                    <option value="Custom Web Design">Custom Web Design</option>
                    <option value="E-Commerce Platform">E-Commerce Platform</option>
                    <option value="SEO & Performance">SEO & Performance</option>
                    <option value="Website Redesign">Website Redesign</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Estimated Budget (ZAR)
                  </label>
                  <select
                    value={formData.budgetRange}
                    onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                    className="w-full bg-[#06090f] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#2ad6c5]"
                  >
                    <option value="R5,000 - R8,000">R5,000 - R8,000 (Starter)</option>
                    <option value="R8,000 - R15,000">R8,000 - R15,000 (Standard)</option>
                    <option value="R15,000 - R30,000">R15,000 - R30,000 (Growth/Shop)</option>
                    <option value="R30,000+">R30,000+ (Custom Enterprise)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Project Brief or Existing Website URL
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about what you want to build, any inspirations, or what your current site lacks..."
                  className="w-full bg-[#06090f] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2ad6c5]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#2ad6c5] text-[#06090f] font-bold text-sm hover:bg-white transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Submit Project Inquiry</span>
                  <ArrowRightIcon size={16} />
                </button>
              </div>

              <div className="pt-3 border-t border-slate-800/80 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                <span>Prefer instant chat?</span>
                <a
                  href="https://wa.me/27614491198"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] font-semibold hover:underline inline-flex items-center gap-1.5"
                >
                  <WhatsAppIcon size={14} className="text-[#25D366]" />
                  <span>Chat on WhatsApp &rarr;</span>
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
