import React, { useState } from 'react';
import { MapPin, SlidersHorizontal, Sparkles, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/carWashData';

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'MapPin': return <MapPin className="w-5 h-5" />;
      case 'SlidersHorizontal': return <SlidersHorizontal className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="process" className="py-20 lg:py-28 bg-[#F8FCFF] relative overflow-hidden">
      {/* Background Subtle Gradient Lines */}
      <div className="absolute top-1/2 left-0 right-0 h-40 bg-gradient-to-b from-[#DDF7FF]/30 to-transparent -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDF7FF] text-[#1677FF] font-manrope font-bold text-xs uppercase tracking-wider mb-4 border border-[#19D3E6]/30">
            <Sparkles className="w-3.5 h-3.5" />
            Simple & Fast Workflow
          </div>
          <h2 id="process-main-heading" className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4">
            How It Works
          </h2>
          <p className="font-inter text-base sm:text-lg text-[#54708A] leading-relaxed">
            From drive-in greeting to showroom-ready exit, enjoy a smooth, reliable, and premium car wash experience.
          </p>
        </div>

        {/* 4 Steps Desktop & Mobile Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/3 left-12 right-12 h-1 bg-gradient-to-r from-[#1677FF] via-[#19D3E6] to-[#1677FF] opacity-30 z-0" />

          {PROCESS_STEPS.map((step, idx) => {
            const isCurrent = activeStep === idx;

            return (
              <div
                key={step.step}
                id={`process-step-${step.step}`}
                onClick={() => setActiveStep(idx)}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col items-start transition-all duration-300 cursor-pointer z-10 ${
                  isCurrent
                    ? 'bg-white border-2 border-[#1677FF] shadow-xl shadow-[#1677FF]/15 scale-[1.02]'
                    : 'bg-white/80 border border-[#DDF7FF] hover:border-[#19D3E6] hover:bg-white shadow-sm'
                }`}
              >
                {/* Step Number Badge */}
                <div className="w-full flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-sora font-extrabold text-sm transition-all duration-300 ${
                      isCurrent
                        ? 'bg-gradient-to-br from-[#1677FF] to-[#19D3E6] text-white shadow-md shadow-[#1677FF]/30'
                        : 'bg-[#DDF7FF] text-[#1677FF]'
                    }`}
                  >
                    {getStepIcon(step.icon)}
                  </div>
                  <span className="font-sora text-3xl font-extrabold text-[#DDF7FF] select-none">
                    {step.step}
                  </span>
                </div>

                {/* Step Title */}
                <h3 className="font-sora text-xl font-bold text-[#071B33] mb-2 flex items-center gap-2">
                  <span>{step.title}</span>
                  {isCurrent && <CheckCircle2 className="w-4 h-4 text-[#1677FF]" />}
                </h3>

                {/* Step Description */}
                <p className="font-inter text-sm text-[#54708A] leading-relaxed mb-4">
                  {step.description}
                </p>

                {/* Additional Detail Box */}
                <div className="mt-auto pt-4 border-t border-[#DDF7FF] w-full text-xs text-[#071B33] font-medium flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#19D3E6]" />
                  <span>{step.detail}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center">
          <p className="font-inter text-sm text-[#54708A]">
            No appointments mandatory for standard washes — Drive in anytime, we are open 24 Hours (24/7).
          </p>
        </div>
      </div>
    </section>
  );
};
