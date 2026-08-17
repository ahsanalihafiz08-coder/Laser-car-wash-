import React, { useState } from 'react';
import { Droplets, Sparkles, Car, Zap, Waves, ShieldCheck, ArrowRight, Clock, Check } from 'lucide-react';
import { SERVICES_DATA } from '../data/carWashData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'exterior' | 'interior' | 'detailing'>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplets': return <Droplets className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Car': return <Car className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Waves': return <Waves className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  const filteredServices = SERVICES_DATA.filter(service => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'exterior') return service.id === 'exterior-wash' || service.id === 'foam-wash' || service.id === 'premium-wash';
    if (selectedFilter === 'interior') return service.id === 'interior-cleaning' || service.id === 'full-car-wash';
    if (selectedFilter === 'detailing') return service.id === 'vehicle-detailing' || service.id === 'premium-wash';
    return true;
  });

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F8FCFF] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#19D3E6]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#1677FF]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDF7FF] text-[#1677FF] font-manrope font-bold text-xs uppercase tracking-wider mb-4 border border-[#19D3E6]/30">
            <Sparkles className="w-3.5 h-3.5" />
            Laser Precision Automotive Care
          </div>
          <h2 id="services-main-heading" className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4">
            Professional Car Care Services
          </h2>
          <p className="font-inter text-base sm:text-lg text-[#54708A] leading-relaxed">
            Tailored washing, thorough foam treatments, and master detailing services engineered for pristine results in the UAE climate.
          </p>

          {/* Service Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'exterior', label: 'Exterior & Foam' },
              { id: 'interior', label: 'Interior Cabin' },
              { id: 'detailing', label: 'Detailing & Protection' },
            ].map((tab) => (
              <button
                key={tab.id}
                id={`filter-tab-${tab.id}`}
                onClick={() => setSelectedFilter(tab.id as any)}
                className={`btn-font px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  selectedFilter === tab.id
                    ? 'bg-[#1677FF] text-white shadow-md shadow-[#1677FF]/25 scale-105'
                    : 'bg-white text-[#54708A] hover:text-[#071B33] hover:bg-[#DDF7FF]/50 border border-[#DDF7FF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col border border-[#DDF7FF] hover:border-[#19D3E6]/60 transition-all duration-300 hover:shadow-xl hover:shadow-[#1677FF]/10 bg-white"
            >
              {/* Card Image Banner with Laser Overlay */}
              <div className="relative h-52 w-full overflow-hidden bg-[#071B33]">
                <img
                  src={service.imageUrl}
                  alt={`${service.name} at Laser Car Wash Umm Al Quwain`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B33]/80 via-[#071B33]/20 to-transparent" />

                {/* Popular Pill */}
                {service.popular && (
                  <div className="absolute top-3 right-3 bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                    Most Popular
                  </div>
                )}

                {/* Icon Badge */}
                <div className="absolute bottom-3 left-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md text-[#1677FF] flex items-center justify-center shadow-md">
                    {getIcon(service.iconName)}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#DDF7FF] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#19D3E6]" />
                      {service.duration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-sora text-xl font-bold text-[#071B33] mb-2 group-hover:text-[#1677FF] transition-colors">
                  {service.name}
                </h3>
                <p className="font-inter text-sm text-[#54708A] mb-4 leading-relaxed">
                  {service.shortDesc}
                </p>

                {/* Feature Bullet Points */}
                <div className="space-y-2 mb-6 pt-2 border-t border-[#DDF7FF]/80 flex-grow">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#071B33]/90">
                      <div className="w-4 h-4 rounded-full bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing Label & Action CTA */}
                <div className="pt-4 border-t border-[#DDF7FF] flex items-center justify-between gap-4 mt-auto">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#54708A]">
                      Price
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-[#1677FF]">
                      {service.pricingLabel}
                    </span>
                  </div>

                  <button
                    id={`service-inquire-btn-${service.id}`}
                    onClick={() => onSelectService(service)}
                    className="btn-font inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#071B33] text-white text-xs sm:text-sm font-semibold hover:bg-[#1677FF] transition-all duration-200 shadow-sm group-hover:shadow-md"
                  >
                    <span>Inquire Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
