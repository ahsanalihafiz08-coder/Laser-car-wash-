/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedService } from './components/FeaturedService';
import { PackagesSection } from './components/PackagesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessSection } from './components/ProcessSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { AboutSection } from './components/AboutSection';
import { LocationSection } from './components/LocationSection';
import { BookingSection } from './components/BookingSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { QuickContactFloating } from './components/QuickContactFloating';
import { ServiceInquiryModal } from './components/ServiceInquiryModal';
import { ServiceItem, PackageItem } from './types';

export default function App() {
  const [selectedInquiryItem, setSelectedInquiryItem] = useState<ServiceItem | PackageItem | null>(null);
  const [bookingPreselectedService, setBookingPreselectedService] = useState<string>('Full Car Wash');

  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) {
      setBookingPreselectedService(serviceName);
    }
    const bookingElement = document.getElementById('book-wash');
    if (bookingElement) {
      bookingElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: ServiceItem) => {
    setSelectedInquiryItem(service);
  };

  const handleSelectPackage = (pkg: PackageItem) => {
    setSelectedInquiryItem(pkg);
  };

  const handleProceedFromModal = (serviceName: string) => {
    handleOpenBooking(serviceName);
  };

  return (
    <div className="min-h-screen bg-[#F8FCFF] text-[#071B33] font-inter flex flex-col relative selection:bg-[#19D3E6]/30">
      {/* Sticky Navigation Bar */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Hero Section */}
      <Hero onOpenBooking={() => handleOpenBooking()} />

      {/* Trust Counters Bar */}
      <TrustBar />

      {/* Services Section */}
      <ServicesSection onSelectService={handleSelectService} />

      {/* Featured Experience Section */}
      <FeaturedService onOpenBooking={() => handleOpenBooking('Premium Wash')} />

      {/* Packages Section */}
      <PackagesSection onSelectPackage={handleSelectPackage} />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* 4-Step Process Section */}
      <ProcessSection />

      {/* Showroom Gallery with Lightbox */}
      <GallerySection />

      {/* Customer Reviews Section */}
      <ReviewsSection />

      {/* About Section */}
      <AboutSection />

      {/* Location, Contact, & Map Section */}
      <LocationSection />

      {/* Online Booking & Inquiry Form */}
      <BookingSection preselectedService={bookingPreselectedService} />

      {/* Final Call to Action */}
      <FinalCTA onOpenBooking={() => handleOpenBooking()} />

      {/* Footer */}
      <Footer />

      {/* Floating Instant Contact Bar */}
      <QuickContactFloating onOpenBooking={handleOpenBooking} />

      {/* Service / Package Pricing Inquiry Dialog */}
      <ServiceInquiryModal
        item={selectedInquiryItem}
        onClose={() => setSelectedInquiryItem(null)}
        onProceedToBooking={handleProceedFromModal}
      />
    </div>
  );
}
