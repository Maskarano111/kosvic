/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import type { ServiceName } from './data/eventData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceName>('Weddings');
  const [serviceSelectionToken, setServiceSelectionToken] = useState(0);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (service: ServiceName) => {
    setSelectedService(service);
    setServiceSelectionToken((prev) => prev + 1);
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#4B2410]">
      <Navbar onBookNowClick={() => scrollToSection('booking')} />

      <main>
        <HeroSection onExploreServices={() => scrollToSection('services')} />
        <ServicesSection onSelectService={handleSelectServiceForBooking} />
        <GallerySection />
        <BookingSection
          selectedService={selectedService}
          serviceSelectionToken={serviceSelectionToken}
        />
        <TestimonialsSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
