import React from 'react';
import { Calendar, Phone, Sparkles, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/carWashData';

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-20 lg:py-24 bg-[#F8FCFF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#071B33] via-[#0d3460] to-[#071B33] p-8 sm:p-14 lg:p-16 text-center text-white shadow-2xl border border-[#19D3E6]/30">
          {/* Subtle Ambient Laser Glows */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#19D3E6]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-[#1677FF]/30 rounded-full blur-3xl pointer-events-none" />

          {/* Laser Accent Lines */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#19D3E6] to-transparent opacity-80" />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            {/* Small Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#19D3E6]/40 text-[#19D3E6] text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Laser Car Wash • Umm Al Quwain
            </div>

            {/* Main CTA Heading */}
            <h2 id="final-cta-heading" className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
              Ready to Make Your Car Shine?
            </h2>

            {/* Supporting Text */}
            <p className="font-inter text-base sm:text-lg text-[#DDF7FF]/80 max-w-xl mb-10 leading-relaxed">
              Give your vehicle the clean, fresh finish it deserves with our precision foam wash, interior rejuvenation, and detailing services.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <button
                id="final-cta-book-btn"
                onClick={onOpenBooking}
                className="btn-font w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white font-bold text-base shadow-lg shadow-[#19D3E6]/25 hover:shadow-xl hover:shadow-[#19D3E6]/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <Calendar className="w-5 h-5" />
                <span>Book a Wash</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                id="final-cta-call-btn"
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="btn-font w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-base backdrop-blur-sm transition-all duration-200"
              >
                <Phone className="w-5 h-5 text-[#19D3E6]" />
                <span>Call {BUSINESS_INFO.phoneFormatted}</span>
              </a>
            </div>

            {/* Trust Footer line */}
            <div className="mt-8 flex items-center gap-4 text-xs text-[#DDF7FF]/70">
              <span>⭐ 4.6 Google Rating</span>
              <span>•</span>
              <span>360 Happy Customers</span>
              <span>•</span>
              <span>Open 24 Hours</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
