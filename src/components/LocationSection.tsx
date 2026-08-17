import React, { useState } from 'react';
import { MapPin, Phone, Copy, Check, Navigation, Clock, MessageCircle, ExternalLink, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/carWashData';

export const LocationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="location" className="py-20 lg:py-28 bg-[#F8FCFF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDF7FF] text-[#1677FF] font-manrope font-bold text-xs uppercase tracking-wider mb-4 border border-[#19D3E6]/30">
            <MapPin className="w-3.5 h-3.5" />
            Prime Location in Umm Al Quwain
          </div>
          <h2 id="location-main-heading" className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4">
            Visit Laser Car Wash
          </h2>
          <p className="font-inter text-base sm:text-lg text-[#54708A] leading-relaxed">
            Conveniently situated on Al Ittihad Street for effortless drive-in access from Umm Al Quwain, Sharjah, and Ajman.
          </p>
        </div>

        {/* Location & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Address & Contact Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-card rounded-3xl p-6 sm:p-8 bg-white border border-[#DDF7FF] shadow-xl">
              <h3 className="font-sora text-xl font-bold text-[#071B33] mb-6 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#19D3E6]" />
                Location & Contact Details
              </h3>

              {/* Exact Address Box with 1-Click Copy */}
              <div className="p-4 rounded-2xl bg-[#F8FCFF] border border-[#DDF7FF] mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1677FF] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1677FF]" />
                    Exact Address
                  </span>
                  <button
                    id="copy-address-btn"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#54708A] hover:text-[#1677FF] transition-colors p-1"
                    title="Copy full address"
                  >
                    {copied ? (
                      <span className="text-emerald-600 flex items-center gap-1 font-semibold">
                        <Check className="w-3.5 h-3.5" /> Copied!
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </span>
                    )}
                  </button>
                </div>
                <p id="full-address-text" className="font-inter text-sm font-medium text-[#071B33] leading-relaxed select-all">
                  {BUSINESS_INFO.address}
                </p>
              </div>

              {/* Phone & Operating Hours */}
              <div className="space-y-3.5 sm:space-y-4 mb-8">
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#DDF7FF] shadow-xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] text-[#54708A] block">Telephone Hotline</span>
                      <a
                        id="location-phone-link"
                        href={`tel:${BUSINESS_INFO.phoneRaw}`}
                        className="font-sora text-sm sm:text-base font-bold text-[#071B33] hover:text-[#1677FF] transition-colors truncate block"
                      >
                        {BUSINESS_INFO.phoneFormatted}
                      </a>
                    </div>
                  </div>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="btn-font px-3.5 py-1.5 rounded-lg bg-[#071B33] text-white text-xs font-semibold hover:bg-[#1677FF] transition-colors shrink-0 whitespace-nowrap"
                  >
                    Call
                  </a>
                </div>

                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#DDF7FF] shadow-xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#DDF7FF] flex items-center justify-center text-[#1677FF] shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] text-[#54708A] block">Working Hours</span>
                      <span className="font-sora text-xs sm:text-sm font-bold text-[#071B33] truncate block">
                        {BUSINESS_INFO.hours}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shrink-0 whitespace-nowrap flex items-center gap-1.5 shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Open Now
                  </span>
                </div>
              </div>

              {/* Action Buttons: Get Directions & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  id="get-directions-btn"
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-font inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white font-bold text-xs sm:text-sm hover:opacity-95 shadow-md shadow-[#1677FF]/20"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  id="whatsapp-chat-btn"
                  href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent('Hello Laser Car Wash, I would like to inquire about a car wash service in Umm Al Quwain.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-font inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#25D366] text-white font-bold text-xs sm:text-sm hover:bg-[#20bd5a] shadow-md shadow-[#25D366]/20 transition-all hover:scale-[1.02]"
                >
                  <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  <span>Chat WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick Landmark Tip */}
            <div className="p-4 rounded-2xl bg-[#DDF7FF]/50 border border-[#19D3E6]/30 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#1677FF] shrink-0 mt-0.5" />
              <p className="text-xs text-[#071B33] leading-relaxed">
                <strong>Drive-in Landmark:</strong> Directly accessible along Al Ittihad Road (E11) in the Al Neefah / Al Ramlah 2 corridor. Look for the Laser Car Wash signage with high-bay wash lanes.
              </p>
            </div>
          </div>

          {/* Right Interactive Visual Map Showcase */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-3 bg-white border border-[#DDF7FF] shadow-xl overflow-hidden flex flex-col">
              {/* Top Map Action Bar */}
              <div className="p-3 bg-[#071B33] rounded-2xl text-white flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#19D3E6] animate-ping" />
                  <span className="font-sora text-xs font-bold">
                    Laser Car Wash • Umm Al Quwain GPS
                  </span>
                </div>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#19D3E6] hover:text-white font-semibold flex items-center gap-1"
                >
                  Open in Google Maps <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Embedded Interactive Map iframe - Compact Height */}
              <div className="relative w-full h-64 sm:h-[280px] rounded-2xl overflow-hidden border border-[#DDF7FF] bg-[#F8FCFF]">
                <iframe
                  title="Laser Car Wash Umm Al Quwain Map Location"
                  src="https://maps.google.com/maps?q=Laser+Car+Wash+Al+Ittihad+St+Al+Neefah+Al+Ramlah2+Emirate+of+Umm+Al+Quwain+United+Arab+Emirates&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                />

                {/* Floating Map Overlay Badge */}
                <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-white/95 backdrop-blur-md p-2.5 sm:p-3 rounded-xl border border-[#19D3E6]/40 shadow-lg flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#1677FF] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-sora text-xs font-bold text-[#071B33]">
                      Laser Car Wash UAQ
                    </h4>
                    <p className="text-[11px] text-[#54708A]">
                      Al Ittihad St, Al Ramlah 2
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
