import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Car, Phone, User, MessageSquare, CheckCircle2, Sparkles, Send, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_DATA } from '../data/carWashData';
import { BookingFormData } from '../types';

interface BookingSectionProps {
  preselectedService?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phoneNumber: '',
    vehicleType: 'Sedan',
    preferredService: 'Full Car Wash',
    preferredDate: '',
    preferredTime: 'Anytime (24/7 Open)',
    specialRequests: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<BookingFormData | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, preferredService: preselectedService }));
    }
  }, [preselectedService]);

  // Set default date to today or tomorrow in YYYY-MM-DD
  useEffect(() => {
    const today = new Date();
    const formatted = today.toISOString().split('T')[0];
    setFormData(prev => ({ ...prev, preferredDate: formatted }));
  }, []);

  const validateForm = () => {
    const newErrors: Partial<Record<keyof BookingFormData, string>> = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please provide your full name.';
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Please provide a valid contact number.';
    } else if (formData.phoneNumber.trim().length < 7) {
      newErrors.phoneNumber = 'Phone number is too short.';
    }
    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Please choose a preferred date.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate short network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...formData });
    }, 600);
  };

  const handleWhatsAppSend = () => {
    if (!submittedData) return;
    const msg = `*Laser Car Wash Booking Request*\n\n` +
      `👤 *Name:* ${submittedData.fullName}\n` +
      `📞 *Phone:* ${submittedData.phoneNumber}\n` +
      `🚗 *Vehicle:* ${submittedData.vehicleType}\n` +
      `✨ *Service:* ${submittedData.preferredService}\n` +
      `📅 *Date:* ${submittedData.preferredDate}\n` +
      `⏰ *Time Slot:* ${submittedData.preferredTime}\n` +
      (submittedData.specialRequests ? `📝 *Notes:* ${submittedData.specialRequests}\n` : '') +
      `\nSent from Laser Car Wash website.`;

    window.open(`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="book-wash" className="py-20 lg:py-28 bg-[#F8FCFF] relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#1677FF]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#19D3E6]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDF7FF] text-[#1677FF] font-manrope font-bold text-xs uppercase tracking-wider mb-4 border border-[#19D3E6]/30">
            <Calendar className="w-3.5 h-3.5" />
            Fast Slot Request
          </div>
          <h2 id="booking-main-heading" className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4">
            Book Your Wash or Inquire
          </h2>
          <p className="font-inter text-base sm:text-lg text-[#54708A] leading-relaxed">
            Reserve your preferred time slot or request a customized service quote. Our team will verify and connect with you quickly.
          </p>
        </div>

        {/* Main Booking Container */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 lg:p-12 bg-white border border-[#DDF7FF] shadow-2xl relative">
          {!submittedData ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label htmlFor="booking-name" className="block font-manrope text-xs font-bold text-[#071B33] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#1677FF]" />
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    placeholder="e.g. Rashid Al-Mansoor"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border bg-[#F8FCFF] text-sm text-[#071B33] font-medium focus:outline-none transition-colors ${
                      errors.fullName ? 'border-rose-400 focus:border-rose-500' : 'border-[#DDF7FF] focus:border-[#1677FF]'
                    }`}
                  />
                  {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName}</p>}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="booking-phone" className="block font-manrope text-xs font-bold text-[#071B33] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#1677FF]" />
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    placeholder="e.g. +971 50 123 4567"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border bg-[#F8FCFF] text-sm text-[#071B33] font-medium focus:outline-none transition-colors ${
                      errors.phoneNumber ? 'border-rose-400 focus:border-rose-500' : 'border-[#DDF7FF] focus:border-[#1677FF]'
                    }`}
                  />
                  {errors.phoneNumber && <p className="text-xs text-rose-500 mt-1">{errors.phoneNumber}</p>}
                </div>
              </div>

              {/* Vehicle Type & Preferred Service */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="booking-vehicle" className="block font-manrope text-xs font-bold text-[#071B33] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Car className="w-3.5 h-3.5 text-[#1677FF]" />
                    Vehicle Type
                  </label>
                  <select
                    id="booking-vehicle"
                    value={formData.vehicleType}
                    onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#DDF7FF] bg-[#F8FCFF] text-sm text-[#071B33] font-medium focus:border-[#1677FF] focus:outline-none"
                  >
                    <option value="Sedan / Hatchback">Sedan / Hatchback</option>
                    <option value="Mid-Size SUV / Crossover">Mid-Size SUV / Crossover</option>
                    <option value="Full-Size 4x4 / Patrol / Land Cruiser">Full-Size 4x4 / Patrol / Land Cruiser</option>
                    <option value="Exotic / Luxury Sports Car">Exotic / Luxury Sports Car</option>
                    <option value="Commercial Pickup / Van">Commercial Pickup / Van</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-service" className="block font-manrope text-xs font-bold text-[#071B33] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#1677FF]" />
                    Preferred Service
                  </label>
                  <select
                    id="booking-service"
                    value={formData.preferredService}
                    onChange={(e) => setFormData({ ...formData, preferredService: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#DDF7FF] bg-[#F8FCFF] text-sm text-[#071B33] font-medium focus:border-[#1677FF] focus:outline-none"
                  >
                    {SERVICES_DATA.map(s => (
                      <option key={s.id} value={s.name}>{s.name} (Inquire Price)</option>
                    ))}
                    <option value="Essential Package">Essential Package</option>
                    <option value="Premium Package">Premium Package</option>
                    <option value="Complete Package">Complete Package</option>
                    <option value="Custom Detailing Request">Custom Detailing Request</option>
                  </select>
                </div>
              </div>

              {/* Preferred Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="booking-date" className="block font-manrope text-xs font-bold text-[#071B33] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#1677FF]" />
                    Preferred Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#DDF7FF] bg-[#F8FCFF] text-sm text-[#071B33] font-medium focus:border-[#1677FF] focus:outline-none"
                  />
                  {errors.preferredDate && <p className="text-xs text-rose-500 mt-1">{errors.preferredDate}</p>}
                </div>

                <div>
                  <label htmlFor="booking-time" className="block font-manrope text-xs font-bold text-[#071B33] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1677FF]" />
                    Preferred Time Slot
                  </label>
                  <select
                    id="booking-time"
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#DDF7FF] bg-[#F8FCFF] text-sm text-[#071B33] font-medium focus:border-[#1677FF] focus:outline-none"
                  >
                    <option value="Anytime (24/7 Open)">Anytime (24/7 Open)</option>
                    <option value="Morning: 06:00 AM - 12:00 PM">Morning: 06:00 AM - 12:00 PM</option>
                    <option value="Afternoon: 12:00 PM - 06:00 PM">Afternoon: 12:00 PM - 06:00 PM</option>
                    <option value="Evening: 06:00 PM - 12:00 AM">Evening: 06:00 PM - 12:00 AM</option>
                    <option value="Night / Late Night: 12:00 AM - 06:00 AM">Night / Late Night: 12:00 AM - 06:00 AM</option>
                  </select>
                </div>
              </div>

              {/* Message / Special Requests */}
              <div>
                <label htmlFor="booking-message" className="block font-manrope text-xs font-bold text-[#071B33] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#1677FF]" />
                  Message / Special Requests (Optional)
                </label>
                <textarea
                  id="booking-message"
                  rows={3}
                  placeholder="e.g. Heavily soiled carpets, engine compartment degreasing, or express request..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#DDF7FF] bg-[#F8FCFF] text-sm text-[#071B33] font-medium focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-[#54708A] text-center sm:text-left">
                  ⚡ Walk-ins are welcome 24/7 on Al Ittihad St.
                </p>

                <button
                  id="booking-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-font w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white font-bold text-base shadow-lg shadow-[#1677FF]/25 hover:shadow-xl hover:shadow-[#1677FF]/35 active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Submitting Request...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Book a Wash</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Successful Booking Request Feedback */
            <div id="booking-success-message" className="py-8 text-center max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-3xl bg-[#DDF7FF] text-[#1677FF] flex items-center justify-center mx-auto mb-6 border border-[#19D3E6]/40 shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-[#1677FF] block mb-1">
                Booking Request Received
              </span>
              <h3 className="font-sora text-2xl sm:text-3xl font-extrabold text-[#071B33] mb-4">
                Thank You, {submittedData.fullName}!
              </h3>

              <div className="p-5 rounded-2xl bg-[#F8FCFF] border border-[#DDF7FF] text-left text-xs sm:text-sm text-[#071B33] space-y-2 mb-6">
                <div className="flex justify-between border-b border-[#DDF7FF] pb-2">
                  <span className="text-[#54708A]">Requested Service:</span>
                  <strong className="font-bold">{submittedData.preferredService}</strong>
                </div>
                <div className="flex justify-between border-b border-[#DDF7FF] pb-2">
                  <span className="text-[#54708A]">Vehicle Type:</span>
                  <strong>{submittedData.vehicleType}</strong>
                </div>
                <div className="flex justify-between border-b border-[#DDF7FF] pb-2">
                  <span className="text-[#54708A]">Date & Time Slot:</span>
                  <strong>{submittedData.preferredDate} ({submittedData.preferredTime})</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#54708A]">Contact Number:</span>
                  <strong>{submittedData.phoneNumber}</strong>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#54708A] mb-8 leading-relaxed">
                Our customer team at Laser Car Wash on Al Ittihad St will review your request and confirm availability via call or WhatsApp.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  id="whatsapp-confirm-booking-btn"
                  onClick={handleWhatsAppSend}
                  className="btn-font w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp for Instant Reply</span>
                </button>

                <button
                  onClick={() => setSubmittedData(null)}
                  className="btn-font w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-[#DDF7FF] text-[#071B33] hover:bg-[#DDF7FF]/50 font-semibold text-xs sm:text-sm"
                >
                  Make Another Request
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
