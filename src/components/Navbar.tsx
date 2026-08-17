import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/carWashData';

interface NavbarProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Packages', href: '#packages' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Process', href: '#process' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-md'
          : 'bg-[#F8FCFF]/95 backdrop-blur-md py-4 border-b border-[#DDF7FF]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <a id="brand-logo-link" href="#home" className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#071B33] via-[#1677FF] to-[#19D3E6] p-0.5 flex items-center justify-center shadow-md group-hover:shadow-[#19D3E6]/40 transition-all duration-300 shrink-0">
              <div className="w-full h-full bg-[#071B33] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#19D3E6] animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-sora font-extrabold text-sm sm:text-lg md:text-xl tracking-tight text-[#071B33] truncate flex items-center gap-1 sm:gap-1.5">
                LASER <span className="text-[#1677FF]">CAR WASH</span>
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-wider uppercase font-semibold text-[#54708A] -mt-0.5 sm:-mt-1 truncate">
                Umm Al Quwain • UAE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav-menu" className="hidden lg:flex items-center gap-6 xl:gap-7 ml-auto mr-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                className="font-manrope text-sm font-semibold text-[#071B33]/80 hover:text-[#1677FF] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-[#1677FF] after:to-[#19D3E6] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Container: CTA Buttons & mobile hamburger menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              id="navbar-call-btn"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="btn-font w-8 h-8 sm:w-auto sm:h-auto sm:px-3.5 sm:py-2.5 rounded-xl border border-[#1677FF]/30 bg-white text-[#071B33] font-semibold text-xs sm:text-sm hover:border-[#1677FF] hover:bg-[#DDF7FF]/40 transition-all duration-200 shadow-xs flex items-center justify-center shrink-0"
              title="Call Now"
              aria-label="Call Laser Car Wash"
            >
              <Phone className="w-4 h-4 text-[#1677FF] shrink-0" />
              <span className="hidden md:inline ml-1.5">Call Now</span>
            </a>

            <button
              id="navbar-book-btn"
              onClick={() => onOpenBooking()}
              className="btn-font inline-flex items-center justify-center gap-1 px-2.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white font-semibold text-xs sm:text-sm hover:opacity-95 hover:shadow-md hover:shadow-[#1677FF]/20 active:scale-[0.98] transition-all duration-200 shrink-0 whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden xs:inline">Book Wash</span>
              <span className="xs:hidden">Book</span>
            </button>

            {/* Mobile Menu Button - prominently visible & clickable */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border border-[#1677FF]/20 text-[#071B33] hover:text-[#1677FF] hover:bg-[#DDF7FF]/60 active:scale-95 transition-all flex items-center justify-center shrink-0 shadow-xs"
              aria-label="Toggle navigation menu"
              title="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-[#071B33]" />
              ) : (
                <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-[#071B33]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-[#DDF7FF] px-6 py-6 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`mobile-nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-manrope text-base font-semibold text-[#071B33] hover:text-[#1677FF] py-2 px-3 rounded-lg hover:bg-[#DDF7FF]/50 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-[#DDF7FF] flex flex-col gap-3">
              <a
                id="mobile-drawer-call-btn"
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="btn-font w-full py-3 rounded-xl border border-[#1677FF] text-[#071B33] font-semibold text-center flex items-center justify-center gap-2 bg-[#DDF7FF]/30"
              >
                <Phone className="w-4 h-4 text-[#1677FF]" />
                Call {BUSINESS_INFO.phoneFormatted}
              </a>
              <button
                id="mobile-drawer-book-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="btn-font w-full py-3 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white font-semibold text-center flex items-center justify-center gap-2 shadow-md shadow-[#1677FF]/20"
              >
                <Calendar className="w-4 h-4" />
                Book a Wash
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
