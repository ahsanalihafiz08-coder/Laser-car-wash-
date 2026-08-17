import React from 'react';
import { Sparkles, CheckCircle2, MapPin, Star, ShieldCheck, Award, HeartHandshake, Eye } from 'lucide-react';
import { WHY_CHOOSE_DATA, BUSINESS_INFO } from '../data/carWashData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'CheckCircle2': return <Eye className="w-6 h-6" />;
      case 'MapPin': return <MapPin className="w-6 h-6" />;
      case 'Star': return <Star className="w-6 h-6 fill-amber-400 text-amber-400" />;
      default: return <ShieldCheck className="w-6 h-6" />;
    }
  };

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-[#F8FCFF] relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#1677FF]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#19D3E6]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDF7FF] text-[#1677FF] font-manrope font-bold text-xs uppercase tracking-wider mb-4 border border-[#19D3E6]/30">
            <Award className="w-3.5 h-3.5" />
            The Laser Car Wash Standard
          </div>
          <h2 id="why-us-main-heading" className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4">
            Why Choose Laser Car Wash
          </h2>
          <p className="font-inter text-base sm:text-lg text-[#54708A] leading-relaxed">
            Delivering precision automotive care in Umm Al Quwain with modern techniques, high-grade solutions, and unmatched customer dedication.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_DATA.map((item, index) => (
            <div
              key={item.id}
              id={`why-card-${item.id}`}
              className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col items-start border border-[#DDF7FF] hover:border-[#19D3E6] bg-white transition-all duration-300 hover:shadow-xl hover:shadow-[#1677FF]/10 group"
            >
              {/* Highlight Tag */}
              <div className="w-full flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#DDF7FF] to-white border border-[#19D3E6]/30 flex items-center justify-center text-[#1677FF] group-hover:scale-110 group-hover:bg-[#1677FF] group-hover:text-white transition-all duration-300 shadow-sm">
                  {getIcon(item.icon)}
                </div>
                <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-[#F8FCFF] border border-[#DDF7FF] text-[#1677FF]">
                  {item.highlight}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-sora text-xl font-bold text-[#071B33] mb-3 group-hover:text-[#1677FF] transition-colors">
                {item.title}
              </h3>
              <p className="font-inter text-sm text-[#54708A] leading-relaxed mb-6">
                {item.description}
              </p>

              {/* Bottom Subtle Indicator */}
              <div className="mt-auto pt-4 border-t border-[#DDF7FF]/80 w-full flex items-center justify-between text-xs text-[#54708A]">
                <span className="font-semibold text-[#071B33]">Standard 0{index + 1}</span>
                <span className="text-[#19D3E6] font-bold">100% Quality</span>
              </div>
            </div>
          ))}
        </div>

        {/* Community Proof Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#071B33] to-[#0d2a4d] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-[#1677FF]/30 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#1677FF]/20 border border-[#19D3E6]/40 flex items-center justify-center text-[#19D3E6] shrink-0">
              <HeartHandshake className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-sora font-bold text-lg sm:text-xl text-white">
                Trusted by 360+ Motoring Enthusiasts Across the UAE
              </h4>
              <p className="text-xs sm:text-sm text-[#DDF7FF]/70">
                Experience why car owners in Umm Al Quwain and neighboring emirates consistently choose Laser Car Wash.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              id="why-us-directions-btn"
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-font px-6 py-3 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white font-bold text-xs sm:text-sm hover:opacity-95 shadow-md shadow-[#1677FF]/20"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
