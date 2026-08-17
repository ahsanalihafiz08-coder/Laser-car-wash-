import React, { useState, useEffect } from 'react';
import { Star, ShieldCheck, Sparkles, Award, Users } from 'lucide-react';
import { BUSINESS_INFO } from '../data/carWashData';

export const TrustBar: React.FC = () => {
  const [reviewsCount, setReviewsCount] = useState(0);
  const [ratingVal, setRatingVal] = useState(0);

  useEffect(() => {
    // Smooth animated counter on load
    const duration = 1200;
    const steps = 30;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setReviewsCount(Math.floor(progress * BUSINESS_INFO.totalReviews));
      setRatingVal(Number((progress * BUSINESS_INFO.rating).toFixed(1)));

      if (step >= steps) {
        setReviewsCount(BUSINESS_INFO.totalReviews);
        setRatingVal(BUSINESS_INFO.rating);
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="trust-bar" className="relative z-20 -mt-6 sm:-mt-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="glass-card rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl shadow-[#1677FF]/5 border border-[#DDF7FF] bg-white/95">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 divide-x-0 md:divide-x divide-[#DDF7FF]">
          {/* Stat 1: 4.6 / 5.0 Rating */}
          <div id="stat-rating" className="flex flex-col items-center text-center px-2 sm:px-4">
            <div className="flex items-center gap-1 mb-1 sm:mb-2">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] mr-1">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
              </div>
              <span className="font-sora text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#071B33]">
                {ratingVal.toFixed(1)}
              </span>
              <span className="font-manrope text-xs sm:text-sm font-semibold text-[#54708A] self-end mb-1">
                / 5.0
              </span>
            </div>
            <div className="flex text-amber-400 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[11px] sm:text-xs font-bold text-[#54708A] uppercase tracking-wider">
              Google Customer Score
            </span>
          </div>

          {/* Stat 2: 360 Reviews */}
          <div id="stat-reviews" className="flex flex-col items-center text-center px-2 sm:px-4">
            <div className="flex items-center gap-2 mb-1 sm:mb-2">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#DDF7FF] flex items-center justify-center text-[#1677FF]">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#1677FF]" />
              </div>
              <span className="font-sora text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#071B33]">
                {reviewsCount}+
              </span>
            </div>
            <span className="font-manrope text-xs sm:text-sm font-bold text-[#071B33] mb-0.5">
              360 Customer Reviews
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-[#54708A]">
              Verified Feedback in UAQ
            </span>
          </div>

          {/* Stat 3: Professional Car Care */}
          <div id="stat-care" className="flex flex-col items-center text-center px-2 sm:px-4">
            <div className="flex items-center gap-2 mb-1 sm:mb-2">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#1677FF]/20 to-[#19D3E6]/30 flex items-center justify-center text-[#1677FF]">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#1677FF]" />
              </div>
              <span className="font-sora text-lg sm:text-xl lg:text-2xl font-extrabold text-[#071B33]">
                Professional
              </span>
            </div>
            <span className="font-manrope text-xs sm:text-sm font-bold text-[#071B33] mb-0.5">
              Car Care Excellence
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-[#54708A]">
              Trained Specialists
            </span>
          </div>

          {/* Stat 4: Premium Service */}
          <div id="stat-service" className="flex flex-col items-center text-center px-2 sm:px-4">
            <div className="flex items-center gap-2 mb-1 sm:mb-2">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#DDF7FF] flex items-center justify-center text-[#19D3E6]">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#1677FF]" />
              </div>
              <span className="font-sora text-lg sm:text-xl lg:text-2xl font-extrabold text-[#071B33]">
                Premium
              </span>
            </div>
            <span className="font-manrope text-xs sm:text-sm font-bold text-[#071B33] mb-0.5">
              Modern Auto Care
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-[#54708A]">
              Foam & Gentle Tools
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
