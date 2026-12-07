/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PropertiesSection } from './components/PropertiesSection';
import { DeliveryPhasesSection } from './components/DeliveryPhasesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { InspectionFormSection } from './components/InspectionFormSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

export default function App() {
  const [selectedUnit, setSelectedUnit] = useState('');

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#1C1917] flex flex-col">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#365314] focus:text-[#F5F3EE] focus:text-sm focus:font-semibold focus:rounded-sm"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <AboutSection />
        <ServicesSection />
        <PropertiesSection onSelectProperty={setSelectedUnit} />
        <DeliveryPhasesSection />
        <TestimonialsSection />
        <InspectionFormSection
          selectedUnit={selectedUnit}
          onUnitChange={setSelectedUnit}
        />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
