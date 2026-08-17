import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Clock, MapPin, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/carWashData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F8FCFF] relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#1677FF]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Grid */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#DDF7FF] shadow-2xl bg-white p-2">
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=700&q=75"
                  alt="Car detailing craftsmanship at Laser Car Wash"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Floating Commitment Card */}
              <div className="p-5 bg-gradient-to-r from-[#071B33] to-[#0d2a4d] rounded-xl mt-2 text-white flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#19D3E6] uppercase tracking-wider block">
                    Our Quality Promise
                  </span>
                  <p className="font-sora text-sm font-bold text-white">
                    Spotless Clean & Paint-Safe Finish
                  </p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-[#1677FF]/30 border border-[#19D3E6]/40 flex items-center justify-center text-[#19D3E6]">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDF7FF] text-[#1677FF] font-manrope font-bold text-xs uppercase tracking-wider mb-4 border border-[#19D3E6]/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              About Laser Car Wash
            </div>

            <h2 id="about-main-heading" className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B33] tracking-tight mb-6">
              More Than Just a Car Wash
            </h2>

            <p className="font-inter text-base sm:text-lg text-[#54708A] leading-relaxed mb-6">
              At <strong>Laser Car Wash</strong>, we treat every vehicle with the utmost precision. Located conveniently on <strong>Al Ittihad Street in Umm Al Quwain</strong>, our facility is engineered to deliver a spotless, mirror-reflective finish while prioritizing paint preservation and cabin cleanliness.
            </p>

            {/* Core Values / Commitments */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
              <div className="p-4 rounded-2xl bg-white border border-[#DDF7FF] shadow-sm flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-manrope font-bold text-sm text-[#071B33]">Professional Vehicle Care</h3>
                  <p className="text-xs text-[#54708A] mt-0.5">
                    Trained technicians utilizing pH-neutral solutions and clean microfiber tools.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#DDF7FF] shadow-sm flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-manrope font-bold text-sm text-[#071B33]">Commitment to Cleanliness</h3>
                  <p className="text-xs text-[#54708A] mt-0.5">
                    Fresh water rinse, filtered air blowers, and thorough interior dusting.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#DDF7FF] shadow-sm flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-manrope font-bold text-sm text-[#071B33]">Customer Convenience</h3>
                  <p className="text-xs text-[#54708A] mt-0.5">
                    Open 24 Hours daily with swift bay transitions.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#DDF7FF] shadow-sm flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0 mt-0.5">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-manrope font-bold text-sm text-[#071B33]">Dedicated to a Great Finish</h3>
                  <p className="text-xs text-[#54708A] mt-0.5">
                    Every car undergoes final inspection before handover to ensure complete satisfaction.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Contact Line */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#071B33]">
              <span className="flex items-center gap-1.5 text-[#1677FF]">
                <MapPin className="w-4 h-4" />
                Al Ittihad St, Al Ramlah 2, UAQ
              </span>
              <span className="text-[#54708A]">•</span>
              <span className="flex items-center gap-1.5 text-[#071B33]">
                <Clock className="w-4 h-4 text-[#1677FF]" />
                Open 24 Hours (Daily)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
