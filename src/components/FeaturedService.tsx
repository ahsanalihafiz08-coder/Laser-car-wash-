import React from 'react';
import { Sparkles, Zap, ShieldCheck, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';

interface FeaturedServiceProps {
  onOpenBooking: () => void;
}

export const FeaturedService: React.FC<FeaturedServiceProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-[#F8FCFF] via-[#DDF7FF]/30 to-[#F8FCFF] relative overflow-hidden">
      {/* Decorative Laser Beams */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#19D3E6] to-transparent opacity-60" />
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#1677FF] to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-br from-[#071B33] via-[#0b2444] to-[#071B33] rounded-3xl p-8 sm:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden border border-[#1677FF]/30">
          {/* Cyan Glow Effect in corner */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#19D3E6]/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#1677FF]/30 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1677FF]/20 border border-[#19D3E6]/40 text-[#19D3E6] text-xs font-bold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                The Laser Car Wash Signature Experience
              </div>

              <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
                A Cleaner Car. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#19D3E6] to-[#DDF7FF]">
                  A Better Drive.
                </span>
              </h2>

              <p className="font-inter text-base sm:text-lg text-[#DDF7FF]/80 leading-relaxed mb-8">
                Experience automotive rejuvenation crafted to protect your paint against harsh UV sunlight, coastal humidity, and fine desert sands.
              </p>

              {/* Three Core Benefits */}
              <div className="space-y-4 w-full mb-10">
                {/* Benefit 1 */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#19D3E6]/40 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[#19D3E6]/20 flex items-center justify-center text-[#19D3E6] shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-manrope font-bold text-base text-white mb-1">Deep Clean</h3>
                    <p className="text-xs sm:text-sm text-[#DDF7FF]/70">
                      High-density active snow foam dissolves entrenched grime without abrasive contact.
                    </p>
                  </div>
                </div>

                {/* Benefit 2 */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#19D3E6]/40 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[#1677FF]/30 flex items-center justify-center text-[#19D3E6] shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-manrope font-bold text-base text-white mb-1">Brilliant Shine</h3>
                    <p className="text-xs sm:text-sm text-[#DDF7FF]/70">
                      Hydrophobic gloss enhancers deliver a deep mirror reflection and water-sheeting seal.
                    </p>
                  </div>
                </div>

                {/* Benefit 3 */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#19D3E6]/40 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[#19D3E6]/20 flex items-center justify-center text-[#19D3E6] shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-manrope font-bold text-base text-white mb-1">Professional Care</h3>
                    <p className="text-xs sm:text-sm text-[#DDF7FF]/70">
                      Meticulous attention to door jambs, tire dressing, interior consoles, and crystal glass.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                id="featured-book-wash-btn"
                onClick={onOpenBooking}
                className="btn-font inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white font-bold text-base shadow-lg shadow-[#19D3E6]/20 hover:shadow-xl hover:shadow-[#19D3E6]/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Your Wash</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Large Luxury Vehicle Visual Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#19D3E6]/30 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
                  alt="Mirror gloss luxury sports car washed at Laser Car Wash"
                  className="w-full h-full object-cover aspect-[4/3] transform hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B33]/85 via-transparent to-transparent" />

                {/* Status Badges - Responsive and bounded within card */}
                <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-6 flex flex-col xs:flex-row sm:flex-row items-start sm:items-center justify-between gap-2 bg-black/60 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/20">
                  <div className="flex items-center gap-2 text-white min-w-0">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#19D3E6] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold truncate">Laser Ultra-Reflective Finish</span>
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold text-[#19D3E6] uppercase tracking-wider bg-[#1677FF]/40 px-2.5 sm:px-3 py-1 rounded-full border border-[#19D3E6]/30 whitespace-nowrap shrink-0">
                    UAE Standard
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
