import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LeadEngineWidget } from './components/LeadEngineWidget';
import { FeaturesGrid } from './components/FeaturesGrid';
import { RoiCalculator } from './components/RoiCalculator';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { PackageModal } from './components/PackageModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('Pro & Performance');

  const handleOpenModal = (pkgName = 'Pro & Performance') => {
    setSelectedPackage(pkgName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation Header */}
      <Header onOpenOrderModal={handleOpenModal} />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Live Pro Demo Interactive Widget */}
        <LeadEngineWidget />

        {/* All 8 Functions Feature Grid */}
        <FeaturesGrid />

        {/* Interactive ROI & Conversion Calculator */}
        <RoiCalculator />

        {/* Pricing Packages */}
        <PricingSection onSelectPackage={handleOpenModal} />

        {/* FAQ Section */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Package / Trial Request Modal */}
      <PackageModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPackage={selectedPackage}
      />
    </div>
  );
}
