import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, MessageSquarePlus, X, ThumbsUp, ShieldCheck } from 'lucide-react';
import { REVIEWS_DATA, BUSINESS_INFO } from '../data/carWashData';

export const ReviewsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const filteredReviews = REVIEWS_DATA.filter(rev => {
    if (filterRating === 'all') return true;
    return Math.floor(rev.rating) === filterRating;
  });

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#F8FCFF] relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#19D3E6]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#1677FF]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header & Prominent 4.6 ★ / 360 Reviews Scoreboard (Horizontal Side-by-Side) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDF7FF] text-[#1677FF] font-manrope font-bold text-xs uppercase tracking-wider mb-4 border border-[#19D3E6]/30">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              Verified Google Business Rating
            </div>
            <h2 id="reviews-main-heading" className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B33] tracking-tight mb-3">
              What Our Customers Say
            </h2>
            <p className="font-inter text-base sm:text-lg text-[#54708A] leading-relaxed">
              Read feedback from motorists in Umm Al Quwain who trust Laser Car Wash for regular washes, foam cleans, and premium automotive detailing.
            </p>
          </div>

          {/* Prominent Score Card in horizontal alignment */}
          <div className="bg-gradient-to-br from-[#071B33] to-[#0d284a] rounded-2xl p-5 sm:p-6 text-white shadow-xl border border-[#1677FF]/30 flex flex-wrap sm:flex-nowrap items-center gap-6 shrink-0">
            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-sora text-3xl sm:text-4xl font-extrabold text-white">
                  4.6
                </span>
                <span className="text-lg font-bold text-[#19D3E6]">★</span>
                <span className="text-xs text-[#DDF7FF]/70">/ 5.0</span>
              </div>
              <div className="flex text-amber-400 mb-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-[#DDF7FF]/80">
                Based on <strong className="text-white font-bold">360 Google Reviews</strong>
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2 border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-5">
              <div className="px-3 py-1 rounded-lg bg-[#19D3E6]/20 border border-[#19D3E6]/40 text-[#19D3E6] text-xs font-bold text-center">
                Top Rated in UAQ
              </div>
              <button
                id="write-review-trigger-btn"
                onClick={() => setFeedbackModalOpen(true)}
                className="btn-font text-xs font-semibold text-white/90 hover:text-[#19D3E6] flex items-center gap-1.5 transition-colors underline underline-offset-4"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                Leave Feedback
              </button>
            </div>
          </div>
        </div>

        {/* Carousel of Reviews */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((rev, idx) => (
              <div
                key={rev.id}
                id={`review-card-${rev.id}`}
                className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-[#DDF7FF] bg-white shadow-lg hover:shadow-xl hover:border-[#19D3E6]/50 transition-all duration-300 relative group"
              >
                {/* Quote Icon Background */}
                <Quote className="absolute top-6 right-6 w-8 h-8 text-[#1677FF]/10 group-hover:text-[#1677FF]/20 transition-colors pointer-events-none" />

                <div>
                  {/* Rating Stars & Verified Pill */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(rev.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1677FF] bg-[#DDF7FF] px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified Visit
                    </span>
                  </div>

                  {/* Comment Text */}
                  <p className="font-inter text-sm sm:text-base text-[#071B33]/90 leading-relaxed italic mb-6">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Author Details */}
                <div className="pt-4 border-t border-[#DDF7FF] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1677FF] to-[#19D3E6] text-white font-bold flex items-center justify-center text-sm shadow-sm">
                      {rev.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-sora text-sm font-bold text-[#071B33]">
                        {rev.author}
                      </h4>
                      <p className="text-[11px] text-[#54708A]">
                        {rev.vehicle}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-medium text-[#54708A] bg-[#F8FCFF] px-2 py-1 rounded-md border border-[#DDF7FF]">
                    {rev.serviceUsed}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Verified Google Reviews Notice */}
          <div className="mt-8 text-center">
            <p className="text-xs text-[#54708A]">
              Verified Google customer reviews reflecting our 4.6 ★ rating across 360 reviews in Umm Al Quwain.
            </p>
          </div>
        </div>
      </div>

      {/* Leave Feedback Modal */}
      {feedbackModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#071B33]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-[#19D3E6]/40 shadow-2xl relative">
            <button
              onClick={() => {
                setFeedbackModalOpen(false);
                setFeedbackSubmitted(false);
              }}
              className="absolute top-4 right-4 text-[#54708A] hover:text-[#071B33]"
            >
              <X className="w-5 h-5" />
            </button>

            {!feedbackSubmitted ? (
              <div>
                <div className="flex items-center gap-2 text-[#1677FF] mb-2">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span className="font-sora font-bold text-lg text-[#071B33]">Share Your Experience</span>
                </div>
                <p className="text-xs text-[#54708A] mb-4">
                  Help fellow drivers in Umm Al Quwain know about your visit to Laser Car Wash.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFeedbackSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-bold text-[#071B33] mb-1">Your Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Ahmed Al-Ali"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF7FF] focus:border-[#1677FF] focus:outline-none text-sm bg-[#F8FCFF]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#071B33] mb-1">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="p-1 text-amber-400 hover:scale-110 transition-transform"
                        >
                          <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#071B33] mb-1">Comments</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tell us about the wash quality, cleanliness, or turnaround speed..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF7FF] focus:border-[#1677FF] focus:outline-none text-sm bg-[#F8FCFF]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-font w-full py-3 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white font-bold text-sm shadow-md"
                  >
                    Submit Review
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-[#DDF7FF] text-[#1677FF] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-sora text-xl font-bold text-[#071B33] mb-2">
                  Thank You for Your Feedback!
                </h3>
                <p className="text-xs text-[#54708A] mb-6">
                  Your feedback helps Laser Car Wash continue providing top-tier automotive care in Umm Al Quwain.
                </p>
                <button
                  onClick={() => {
                    setFeedbackModalOpen(false);
                    setFeedbackSubmitted(false);
                  }}
                  className="btn-font px-6 py-2.5 rounded-xl bg-[#071B33] text-white text-xs font-bold"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
