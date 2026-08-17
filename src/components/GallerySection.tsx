import React, { useState } from 'react';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/carWashData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Exterior Wash' | 'Interior' | 'Detailing' | 'Finished Cars'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Exterior Wash', 'Interior', 'Detailing', 'Finished Cars'] as const;

  const filteredItems = GALLERY_ITEMS.filter(item => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    // Fallback in case of broken image URL
    e.currentTarget.src = 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80';
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F8FCFF] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDF7FF] text-[#1677FF] font-manrope font-bold text-xs uppercase tracking-wider mb-4 border border-[#19D3E6]/30">
            <Sparkles className="w-3.5 h-3.5" />
            Showroom Results
          </div>
          <h2 id="gallery-main-heading" className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4">
            Our Work & Finished Vehicles
          </h2>
          <p className="font-inter text-base sm:text-lg text-[#54708A] leading-relaxed">
            Explore authentic transformations, high-gloss paint finishes, snow foam pre-rinses, and meticulously conditioned car interiors.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`gallery-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setActiveCategory(cat)}
                className={`btn-font px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white shadow-md shadow-[#1677FF]/25 scale-105'
                    : 'bg-white text-[#54708A] hover:text-[#071B33] hover:bg-[#DDF7FF]/50 border border-[#DDF7FF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              id={`gallery-item-${item.id}`}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-2xl overflow-hidden bg-[#071B33] border border-[#DDF7FF] shadow-md hover:shadow-xl hover:shadow-[#1677FF]/15 cursor-pointer aspect-[4/3] sm:aspect-square transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                decoding="async"
                onError={handleImageError}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Cyan / Navy Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B33]/90 via-[#071B33]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#19D3E6] mb-1">
                  {item.category}
                </span>
                <h4 className="font-sora text-sm font-bold text-white mb-1">
                  {item.title}
                </h4>
                <p className="text-[11px] text-[#DDF7FF]/80 line-clamp-2 mb-3">
                  {item.description}
                </p>

                <div className="flex items-center gap-1 text-[11px] font-semibold text-[#19D3E6]">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Click to view in full resolution</span>
                </div>
              </div>

              {/* Subtle top category tag */}
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#071B33] text-[10px] font-bold px-2.5 py-1 rounded-full group-hover:opacity-0 transition-opacity duration-200">
                {item.category}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightweight Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          id="gallery-lightbox-modal"
          className="fixed inset-0 z-50 bg-[#071B33]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full bg-[#071B33] rounded-3xl overflow-hidden border border-[#19D3E6]/40 shadow-2xl flex flex-col text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              id="lightbox-close-btn"
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#1677FF] text-white flex items-center justify-center transition-colors"
              aria-label="Close image modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Navigation Buttons */}
            <button
              id="lightbox-prev-btn"
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#1677FF] text-white flex items-center justify-center transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              id="lightbox-next-btn"
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#1677FF] text-white flex items-center justify-center transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image display */}
            <div className="relative w-full max-h-[70vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={filteredItems[lightboxIndex].imageUrl}
                alt={filteredItems[lightboxIndex].title}
                decoding="async"
                onError={handleImageError}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Image Details Bar */}
            <div className="p-6 bg-[#071B33] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#19D3E6]">
                  {filteredItems[lightboxIndex].category} • {lightboxIndex + 1} of {filteredItems.length}
                </span>
                <h3 className="font-sora text-lg font-bold text-white mt-0.5">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <p className="text-xs text-[#DDF7FF]/80 mt-1">
                  {filteredItems[lightboxIndex].description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#DDF7FF]/60">Laser Car Wash Umm Al Quwain</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
