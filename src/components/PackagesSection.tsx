import React from 'react';
import { Check, Sparkles, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { PACKAGES_DATA } from '../data/carWashData';
import { PackageItem } from '../types';

interface PackagesSectionProps {
  onSelectPackage: (pkg: PackageItem) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="py-20 lg:py-28 bg-[#F8FCFF] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDF7FF] text-[#1677FF] font-manrope font-bold text-xs uppercase tracking-wider mb-4 border border-[#19D3E6]/30">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Care Packages
          </div>
          <h2 id="packages-main-heading" className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4">
            Tailored Wash & Detailing Packages
          </h2>
          <p className="font-inter text-base sm:text-lg text-[#54708A] leading-relaxed">
            Choose the ideal level of care for your sedan, SUV, or luxury vehicle. Contact our team for customized fleet and vehicle pricing.
          </p>
        </div>

        {/* 3 Packages Cards: Horizontal side-by-side 3-column grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PACKAGES_DATA.map((pkg) => (
            <div
              key={pkg.id}
              id={`package-card-${pkg.id}`}
              className={`relative rounded-3xl p-8 flex flex-col transition-all duration-300 ${
                pkg.isPopular
                  ? 'bg-gradient-to-b from-white to-[#DDF7FF]/60 border-2 border-[#1677FF] shadow-2xl shadow-[#1677FF]/15 lg:-translate-y-3'
                  : 'bg-white border border-[#DDF7FF] hover:border-[#19D3E6] shadow-lg shadow-[#071B33]/5'
              }`}
            >
              {/* Popular Badge */}
              {pkg.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Recommended Package
                </div>
              )}

              {/* Package Title & Subtitle */}
              <div className="mb-6">
                <span className="text-xs font-bold text-[#1677FF] uppercase tracking-wider block mb-1">
                  {pkg.subtitle}
                </span>
                <h3 className="font-sora text-2xl font-extrabold text-[#071B33]">
                  {pkg.name}
                </h3>
                <p className="font-inter text-sm text-[#54708A] mt-2">
                  {pkg.description}
                </p>
              </div>

              {/* Pricing Box */}
              <div className="p-4 rounded-2xl bg-[#F8FCFF] border border-[#DDF7FF] mb-6 text-center">
                <span className="text-xs text-[#54708A] block font-medium mb-1">Transparent Pricing</span>
                <span className="font-sora text-lg font-bold text-[#1677FF]">
                  {pkg.pricingLabel}
                </span>
                <span className="text-[11px] text-[#54708A] block mt-1">
                  {pkg.idealFor}
                </span>
              </div>

              {/* Features List */}
              <div className="space-y-3 mb-8 flex-grow">
                <span className="text-xs font-bold uppercase tracking-wider text-[#071B33] block mb-2">
                  Package Highlights:
                </span>
                {pkg.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#071B33]/90">
                    <div className="w-4 h-4 rounded-full bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button
                id={`package-cta-btn-${pkg.id}`}
                onClick={() => onSelectPackage(pkg)}
                className={`btn-font w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                  pkg.isPopular
                    ? 'bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white shadow-lg shadow-[#1677FF]/25 hover:shadow-xl hover:shadow-[#1677FF]/35 active:scale-[0.99]'
                    : 'bg-[#071B33] text-white hover:bg-[#1677FF] active:scale-[0.99]'
                }`}
              >
                <span>{pkg.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Custom Quote Notice */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-[#DDF7FF] flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto shadow-sm">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-manrope font-bold text-sm text-[#071B33]">
                Need Custom Detailing or Fleet Service?
              </h4>
              <p className="text-xs text-[#54708A]">
                We offer tailored solutions for dealerships, company fleets, and exotic luxury cars.
              </p>
            </div>
          </div>
          <a
            id="packages-custom-quote-btn"
            href="tel:+971585892262"
            className="btn-font px-5 py-2.5 rounded-xl border border-[#1677FF] text-[#1677FF] hover:bg-[#1677FF] hover:text-white text-xs font-bold transition-colors shrink-0"
          >
            Call +971 58 589 2262
          </a>
        </div>
      </div>
    </section>
  );
};
