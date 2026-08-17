import React from 'react';
import { Phone, MapPin, Clock, Sparkles, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_DATA } from '../data/carWashData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#071B33] text-white border-t border-[#1677FF]/20 relative overflow-hidden">
      {/* Laser Top Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#19D3E6] to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a href="#home" className="flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1677FF] to-[#19D3E6] p-0.5 flex items-center justify-center shadow-md">
                <div className="w-full h-full bg-[#071B33] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#19D3E6]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-sora font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5">
                  LASER <span className="text-[#19D3E6]">CAR WASH</span>
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-[#DDF7FF]/70 -mt-1">
                  Umm Al Quwain • UAE
                </span>
              </div>
            </a>

            <p className="font-inter text-xs sm:text-sm text-[#DDF7FF]/70 leading-relaxed mb-6">
              Precision car washing, high-density snow foam baths, interior sanitization, and expert automotive detailing located on Al Ittihad St in Umm Al Quwain.
            </p>

            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-[#DDF7FF]">
              <span className="text-amber-400 font-bold">⭐ 4.6 / 5.0</span>
              <span className="text-white/40">•</span>
              <span>360 Google Reviews</span>
              <span className="text-white/40">•</span>
              <span className="text-[#19D3E6] font-semibold">Open Daily</span>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-sora font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-[#1677FF]/30 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#DDF7FF]/70 font-medium">
              <li>
                <a href="#home" className="hover:text-[#19D3E6] transition-colors">Home</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#19D3E6] transition-colors">Services</a>
              </li>
              <li>
                <a href="#packages" className="hover:text-[#19D3E6] transition-colors">Packages</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#19D3E6] transition-colors">Why Us</a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#19D3E6] transition-colors">Process</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#19D3E6] transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#19D3E6] transition-colors">Reviews</a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#19D3E6] transition-colors">Location</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Services (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-sora font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-[#1677FF]/30 pb-2">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#DDF7FF]/70 font-medium">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-[#19D3E6] transition-colors flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-[#19D3E6]" />
                    <span>{service.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Location Info (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-sora font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-[#1677FF]/30 pb-2">
              Contact & Hours
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-[#DDF7FF]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#19D3E6] shrink-0 mt-0.5" />
                <span>
                  Al Ittihad St - Al Neefah - Al Ramlah2 - Emirate of Umm Al Quwain - UAE
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#19D3E6] shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-white font-bold text-[#19D3E6]">
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#19D3E6] shrink-0" />
                <span>{BUSINESS_INFO.hours}</span>
              </div>

              {/* Social Brand Logo Icons: Instagram, WhatsApp, Email, Facebook */}
              <div className="pt-3">
                <span className="text-xs font-semibold text-white/80 block mb-2.5">Connect With Us</span>
                <div className="flex items-center gap-2.5">
                  {/* Instagram */}
                  <a
                    id="footer-social-instagram"
                    href="https://www.instagram.com/lasercarwash?igsh=c3pwNHVtcXhoYnRr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white transition-all hover:scale-110 shadow-md hover:shadow-pink-500/25 shrink-0"
                    title="Instagram - @lasercarwash"
                    aria-label="Laser Car Wash on Instagram"
                  >
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  {/* WhatsApp */}
                  <a
                    id="footer-social-whatsapp"
                    href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent('Hello Laser Car Wash, I would like to inquire about car wash services.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] flex items-center justify-center text-white transition-all hover:scale-110 shadow-md hover:shadow-green-500/25 shrink-0"
                    title="WhatsApp: +971 58 589 2262"
                    aria-label="Laser Car Wash on WhatsApp"
                  >
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </a>

                  {/* Email (Gmail Official Red) */}
                  <a
                    id="footer-social-email"
                    href="mailto:a.alali.38107@gmail.com"
                    className="w-9 h-9 rounded-xl bg-[#EA4335] hover:bg-[#d93025] flex items-center justify-center text-white transition-all hover:scale-110 shadow-md hover:shadow-red-500/25 shrink-0"
                    title="Email: a.alali.38107@gmail.com"
                    aria-label="Email Laser Car Wash"
                  >
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                      <path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l9.518 7.713 9.518-7.713v11.817h-19.036z" />
                    </svg>
                  </a>

                  {/* Facebook (Official Facebook Blue) */}
                  <a
                    id="footer-social-facebook"
                    href="#home"
                    className="w-9 h-9 rounded-xl bg-[#1877F2] hover:bg-[#166fe5] flex items-center justify-center text-white transition-all hover:scale-110 shadow-md hover:shadow-blue-500/25 shrink-0"
                    title="Facebook"
                    aria-label="Laser Car Wash on Facebook"
                  >
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                      <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DDF7FF]/60">
          <p>
            © {new Date().getFullYear()} Laser Car Wash. All rights reserved. Umm Al Quwain, United Arab Emirates.
          </p>

          <button
            id="footer-back-to-top-btn"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#DDF7FF] hover:text-[#19D3E6] transition-colors p-2 rounded-lg hover:bg-white/5"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
