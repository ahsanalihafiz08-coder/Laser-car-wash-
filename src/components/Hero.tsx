import React from 'react';
import { Calendar, ChevronDown, Sparkles, ShieldCheck, Zap, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/carWashData';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center bg-gradient-to-b from-[#F8FCFF] via-[#DDF7FF]/40 to-[#F8FCFF] overflow-hidden pt-4 sm:pt-6 pb-12 lg:pt-8 lg:pb-16"
    >
      {/* Futuristic Background Ambient Glows (Electric Blue & Cyan, No Black) */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#19D3E6]/15 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-[#1677FF]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#DDF7FF] rounded-full blur-2xl pointer-events-none" />

      {/* Decorative Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#1677FF 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Trust Indicator Pill */}
          <div 
            id="hero-trust-badge"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#19D3E6]/40 shadow-sm text-xs font-semibold text-[#071B33] mb-5 backdrop-blur-sm"
          >
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[#071B33] font-bold">4.6/5</span>
            <span className="text-[#54708A] font-normal">• from 360 Reviews</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#19D3E6] animate-ping" />
          </div>

          {/* Main Heading */}
          <h1 
            id="hero-main-heading"
            className="font-sora text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#071B33] tracking-tight leading-[1.15] mb-5"
          >
            Give Your Car the{' '}
            <span className="text-gradient-cyan relative inline-block">
              Laser Clean
              <span className="absolute -bottom-1.5 left-0 w-full h-1 bg-gradient-to-r from-[#1677FF] to-[#19D3E6] rounded-full opacity-80" />
            </span>{' '}
            It Deserves
          </h1>

          {/* Supporting Subtext */}
          <p 
            id="hero-subtext"
            className="font-inter text-base sm:text-lg lg:text-xl text-[#54708A] max-w-2xl leading-relaxed mb-8"
          >
            Premium car washing designed to leave your vehicle spotless, fresh and ready to shine with precision care on Al Ittihad St, Umm Al Quwain.
          </p>

          {/* Primary & Secondary Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-10">
            <button
              id="hero-book-cta-btn"
              onClick={onOpenBooking}
              className="btn-font inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#1677FF] via-[#1677FF] to-[#19D3E6] text-white font-semibold text-base shadow-lg shadow-[#1677FF]/30 hover:shadow-xl hover:shadow-[#1677FF]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 w-full sm:w-auto"
            >
              <Calendar className="w-5 h-5" />
              <span>Book a Wash</span>
            </button>

            <a
              id="hero-explore-services-btn"
              href="#services"
              className="btn-font inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white border-2 border-[#1677FF]/30 text-[#071B33] font-semibold text-base hover:border-[#1677FF] hover:bg-[#DDF7FF]/50 transition-all duration-200 shadow-sm w-full sm:w-auto"
            >
              <span>Explore Services</span>
            </a>
          </div>

          {/* Quick Benefits Tickers in a clean centered row */}
          <div className="grid grid-cols-3 gap-3 sm:gap-8 pt-6 border-t border-[#1677FF]/15 w-full max-w-2xl justify-items-center">
            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <div className="w-9 h-9 rounded-lg bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#071B33]">Laser Clean</span>
                <span className="text-[11px] text-[#54708A]">Spotless Finish</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <div className="w-9 h-9 rounded-lg bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#071B33]">Fast Turn</span>
                <span className="text-[11px] text-[#54708A]">Zero Delay</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <div className="w-9 h-9 rounded-lg bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#071B33]">Paint Safe</span>
                <span className="text-[11px] text-[#54708A]">pH Neutral</span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <div className="mt-12 flex flex-col items-center justify-center">
          <a
            id="hero-scroll-indicator"
            href="#trust-bar"
            className="flex flex-col items-center gap-2 text-xs font-semibold text-[#54708A] hover:text-[#1677FF] transition-colors group"
          >
            <span>DISCOVER MORE</span>
            <div className="w-6 h-10 rounded-full border-2 border-[#1677FF]/40 flex items-start justify-center p-1 group-hover:border-[#1677FF] transition-colors">
              <div className="w-1.5 h-2.5 rounded-full bg-[#1677FF] animate-bounce" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
