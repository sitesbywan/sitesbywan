import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsStrip } from './components/MetricsStrip';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { FaqSection } from './components/FaqSection';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Custom Web Design');

  const handleOpenContact = (service?: string) => {
    if (service) setSelectedService(service);
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
  };

  const handleScrollToNext = () => {
    const nextSection = document.getElementById('metrics-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#06090f] text-slate-100 flex flex-col font-sans selection:bg-[#2ad6c5] selection:text-[#06090f]">
      {/* Dynamic Navigation Bar (Transparent over Hero -> Solid White on Scroll) */}
      <Navbar onOpenContact={() => handleOpenContact()} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Full-viewport-height Hero */}
        <Hero
          onStartProject={() => handleOpenContact()}
        />

        {/* Overlapping Stats/Metrics Strip */}
        <MetricsStrip />

        {/* Services / What We Build */}
        <ServicesSection onStartProject={() => handleOpenContact()} />

        {/* 14-Day Sprint Process */}
        <ProcessSection onStartProject={() => handleOpenContact()} />

        {/* FAQ Section */}
        <FaqSection onStartProject={() => handleOpenContact()} />
      </main>

      {/* Footer */}
      <Footer onOpenContact={() => handleOpenContact()} />

      {/* Interactive Project Inquiry & Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={handleCloseContact}
        defaultService={selectedService}
      />
    </div>
  );
}
