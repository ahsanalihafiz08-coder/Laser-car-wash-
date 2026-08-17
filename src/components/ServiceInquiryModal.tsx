import React, { useState } from 'react';
import { X, Check, Phone, MessageCircle, Calendar, Sparkles, Send } from 'lucide-react';
import { ServiceItem, PackageItem } from '../types';
import { BUSINESS_INFO } from '../data/carWashData';

interface ServiceInquiryModalProps {
  item: ServiceItem | PackageItem | null;
  onClose: () => void;
  onProceedToBooking: (name: string) => void;
}

export const ServiceInquiryModal: React.FC<ServiceInquiryModalProps> = ({ item, onClose, onProceedToBooking }) => {
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [vehicleModel, setVehicleModel] = useState('Sedan');
  const [submitted, setSubmitted] = useState(false);

  if (!item) return null;

  const isService = 'duration' in item;

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userPhone.trim()) return;
    setSubmitted(true);
  };

  const handleDirectWhatsApp = () => {
    const msg = `Hello Laser Car Wash, I am inquiring about pricing for *${item.name}* on my *${vehicleModel}*.\nName: ${userName || 'Customer'}\nPhone: ${userPhone || 'Provided via website'}`;
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#071B33]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl p-5 sm:p-8 max-w-lg w-full border border-[#19D3E6]/40 shadow-2xl relative my-auto max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-[#F8FCFF] border border-[#DDF7FF] text-[#54708A] hover:text-[#071B33] flex items-center justify-center transition-colors z-10"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 text-[#1677FF] mb-1 pr-8">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Service Quote & Inquiry</span>
            </div>
            <h3 className="font-sora text-xl sm:text-2xl font-extrabold text-[#071B33] mb-2 pr-8">
              {item.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#54708A] mb-4 sm:mb-6">
              {item.description || (item as any).shortDesc}
            </p>

            {/* Inclusions */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F8FCFF] border border-[#DDF7FF] mb-4 sm:mb-6">
              <span className="text-xs font-bold text-[#071B33] uppercase tracking-wider block mb-2">
                What's Included:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#071B33]/90">
                    <Check className="w-3.5 h-3.5 text-[#1677FF] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Pricing Inquiry Form */}
            <form onSubmit={handleQuickInquiry} className="space-y-3.5 sm:space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#071B33] mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mohammed"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF7FF] bg-[#F8FCFF] text-sm text-[#071B33] focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#071B33] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+971 5X XXX XXXX"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF7FF] bg-[#F8FCFF] text-sm text-[#071B33] focus:border-[#1677FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#071B33] mb-1">Vehicle Type</label>
                  <select
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF7FF] bg-[#F8FCFF] text-sm text-[#071B33] focus:border-[#1677FF] focus:outline-none"
                  >
                    <option value="Sedan">Sedan</option>
                    <option value="SUV / 4x4">SUV / 4x4</option>
                    <option value="Luxury / Sports">Luxury / Sports</option>
                    <option value="Commercial Van / Truck">Commercial Van / Truck</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <button
                  type="submit"
                  className="btn-font w-full sm:flex-1 py-3 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-[#1677FF]/20 active:scale-[0.98] transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Request Pricing Quote</span>
                </button>

                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="btn-font w-full sm:w-auto px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all"
                >
                  <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-[#DDF7FF] text-[#1677FF] flex items-center justify-center mx-auto mb-4 border border-[#19D3E6]/40">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>
            <h3 className="font-sora text-xl font-bold text-[#071B33] mb-2">
              Inquiry Sent for {item.name}!
            </h3>
            <p className="text-xs sm:text-sm text-[#54708A] mb-6 leading-relaxed">
              Our team at Laser Car Wash will contact you at <strong>{userPhone}</strong> with exact pricing and bay availability.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleDirectWhatsApp}
                className="btn-font w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span>Open in WhatsApp</span>
              </button>
              <button
                onClick={() => {
                  onClose();
                  onProceedToBooking(item.name);
                }}
                className="btn-font w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#071B33] text-white font-bold text-xs"
              >
                Go to Full Booking
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
