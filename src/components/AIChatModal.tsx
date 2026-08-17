import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Sparkles, MapPin, Phone, Clock, Calendar, MessageCircle, RotateCcw } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_DATA, PACKAGES_DATA } from '../data/carWashData';

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: (serviceName?: string) => void;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  suggestedAction?: {
    label: string;
    actionType: 'booking' | 'call' | 'whatsapp' | 'maps';
    data?: string;
  };
}

export const AIChatModal: React.FC<AIChatModalProps> = ({ isOpen, onClose, onOpenBooking }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: `Hello! 👋 I'm your Laser Car Wash Assistant in Umm Al Quwain. How can I help you today? You can ask me about our wash packages, services, working hours, exact location on Al Ittihad St, or booking a wash!`,
      timestamp: 'Just now',
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    'What are your working hours?',
    'Where are you located in UAQ?',
    'What wash packages do you offer?',
    'How do I book a wash?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const generateAnswer = (userQuery: string): { text: string; action?: Message['suggestedAction'] } => {
    const q = userQuery.toLowerCase();

    if (q.includes('hour') || q.includes('time') || q.includes('open') || q.includes('close')) {
      return {
        text: `Laser Car Wash is open **${BUSINESS_INFO.hours}**! We are open 7 days a week to serve you on Al Ittihad St in Umm Al Quwain.`,
        action: { label: 'Call Hotline', actionType: 'call', data: BUSINESS_INFO.phoneRaw }
      };
    }

    if (q.includes('location') || q.includes('where') || q.includes('address') || q.includes('map') || q.includes('directions') || q.includes('uaq')) {
      return {
        text: `We are located at:\n**${BUSINESS_INFO.address}**\n\nDirectly on Al Ittihad Road (E11) in the Al Neefah / Al Ramlah 2 corridor in Umm Al Quwain.`,
        action: { label: 'Open in Google Maps', actionType: 'maps', data: BUSINESS_INFO.googleMapsUrl }
      };
    }

    if (q.includes('package') || q.includes('essential') || q.includes('premium') || q.includes('complete') || q.includes('plan')) {
      return {
        text: `We offer 3 dedicated packages:\n\n1. **Essential**: High-pressure exterior wash, wheel rinse, microfiber dry & cabin dust wipe.\n2. **Premium (Most Popular)**: Active snow foam pre-soak, complete interior cabin detail, hydrophobic gloss booster & tire conditioning.\n3. **Complete**: Full foam bath, deep steam sanitization, leather care, engine bay detail & clear coat seal.`,
        action: { label: 'Book Package', actionType: 'booking' }
      };
    }

    if (q.includes('price') || q.includes('cost') || q.includes('rate') || q.includes('how much') || q.includes('aed')) {
      return {
        text: `Our pricing varies by vehicle size (Sedan, SUV, or Luxury Vehicle) and package tier. Please contact our team directly via WhatsApp or phone for instant tailored rates!`,
        action: { label: 'WhatsApp for Pricing', actionType: 'whatsapp', data: BUSINESS_INFO.whatsappRaw }
      };
    }

    if (q.includes('service') || q.includes('foam') || q.includes('detail') || q.includes('interior') || q.includes('exterior')) {
      return {
        text: `Our key services include:\n• **Exterior Wash** (High-pressure rinse & microfiber finish)\n• **Interior Cleaning** (Deep vacuuming & dashboard rejuvenation)\n• **Full Car Wash** (Complete inside-and-out care)\n• **Premium Wash** (Hydrophobic gloss formula & rim dressing)\n• **Foam Wash** (Zero-scratch active snow foam bath)\n• **Vehicle Detailing** (Multi-stage machine polish & leather steam care)`,
        action: { label: 'Book a Service', actionType: 'booking' }
      };
    }

    if (q.includes('book') || q.includes('appointment') || q.includes('reserve') || q.includes('slot')) {
      return {
        text: `You can book a wash instantly using our online booking form or via WhatsApp! Walk-ins on Al Ittihad St are also warmly welcomed 24 Hours daily (24/7).`,
        action: { label: 'Open Booking Form', actionType: 'booking' }
      };
    }

    if (q.includes('review') || q.includes('rating') || q.includes('score')) {
      return {
        text: `Laser Car Wash is proud to have a **4.6 / 5.0 rating** across **360+ verified Google customer reviews** from motorists across Umm Al Quwain, Sharjah, and Ajman!`,
        action: { label: 'Get Directions', actionType: 'maps', data: BUSINESS_INFO.googleMapsUrl }
      };
    }

    if (q.includes('phone') || q.includes('contact') || q.includes('call') || q.includes('number')) {
      return {
        text: `You can reach Laser Car Wash directly at **${BUSINESS_INFO.phoneFormatted}** or via WhatsApp anytime!`,
        action: { label: `Call ${BUSINESS_INFO.phoneFormatted}`, actionType: 'call', data: BUSINESS_INFO.phoneRaw }
      };
    }

    // Default Fallback
    return {
      text: `Laser Car Wash is Umm Al Quwain's premier car care facility on Al Ittihad St. We provide fast exterior foam washes, deep interior cleaning, and full vehicle detailing daily from 8:00 AM to 11:00 PM. How can we best assist your vehicle today?`,
      action: { label: 'WhatsApp Inquiry', actionType: 'whatsapp', data: BUSINESS_INFO.whatsappRaw }
    };
  };

  const handleSend = (textToSend?: string) => {
    const messageText = (textToSend || input).trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: messageText,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAnswer(messageText);
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.text,
        timestamp: 'Just now',
        suggestedAction: response.action,
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 450);
  };

  const handleActionClick = (action: NonNullable<Message['suggestedAction']>) => {
    if (action.actionType === 'booking') {
      onClose();
      onOpenBooking();
    } else if (action.actionType === 'call') {
      window.location.href = `tel:${action.data || BUSINESS_INFO.phoneRaw}`;
    } else if (action.actionType === 'whatsapp') {
      window.open(`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent('Hello Laser Car Wash, I have an inquiry from your AI Assistant.')}`, '_blank');
    } else if (action.actionType === 'maps') {
      window.open(BUSINESS_INFO.googleMapsUrl, '_blank');
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'ai',
        text: `Chat reset. How can I help you with Laser Car Wash in Umm Al Quwain today?`,
        timestamp: 'Just now',
      }
    ]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:justify-center p-2 sm:p-4 bg-[#071B33]/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        id="ai-chatbot-window"
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#19D3E6]/30 overflow-hidden flex flex-col h-[85vh] max-h-[620px] animate-in slide-in-from-bottom-6 duration-300"
      >
        {/* Chat Header */}
        <div className="p-4 bg-gradient-to-r from-[#071B33] via-[#0b2447] to-[#1677FF] text-white flex items-center justify-between border-b border-[#19D3E6]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#1677FF] to-[#19D3E6] p-0.5 flex items-center justify-center shadow-md shadow-[#19D3E6]/20">
              <div className="w-full h-full bg-[#071B33] rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#19D3E6] animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-sora text-sm font-bold text-white">
                  Laser Car Wash AI Assistant
                </h3>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <p className="text-[11px] text-[#DDF7FF]/80">
                Instant answers • Umm Al Quwain, UAE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleReset}
              title="Reset Chat"
              className="p-2 text-[#DDF7FF]/70 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              title="Close Chat"
              className="p-2 text-[#DDF7FF]/70 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8FCFF]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-[#1677FF] text-white rounded-br-none'
                    : 'bg-white text-[#071B33] border border-[#DDF7FF] rounded-bl-none'
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>
                {msg.suggestedAction && (
                  <div className="mt-3 pt-2.5 border-t border-[#DDF7FF] flex flex-wrap gap-2">
                    <button
                      onClick={() => handleActionClick(msg.suggestedAction!)}
                      className="btn-font inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#1677FF] to-[#19D3E6] text-white text-xs font-bold shadow hover:opacity-95 transition-all"
                    >
                      {msg.suggestedAction.actionType === 'booking' && <Calendar className="w-3.5 h-3.5" />}
                      {msg.suggestedAction.actionType === 'call' && <Phone className="w-3.5 h-3.5" />}
                      {msg.suggestedAction.actionType === 'whatsapp' && <MessageCircle className="w-3.5 h-3.5" />}
                      {msg.suggestedAction.actionType === 'maps' && <MapPin className="w-3.5 h-3.5" />}
                      <span>{msg.suggestedAction.label}</span>
                    </button>
                  </div>
                )}
              </div>
              <span className="text-[10px] text-[#54708A] mt-1 px-1">{msg.timestamp}</span>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 p-3 bg-white rounded-2xl border border-[#DDF7FF] max-w-[120px]">
              <div className="w-2 h-2 rounded-full bg-[#1677FF] animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 rounded-full bg-[#1677FF] animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 rounded-full bg-[#1677FF] animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3 py-2 bg-white border-t border-[#DDF7FF] overflow-x-auto whitespace-nowrap flex gap-2">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-[11px] font-semibold text-[#1677FF] bg-[#DDF7FF]/60 hover:bg-[#DDF7FF] px-2.5 py-1 rounded-full border border-[#19D3E6]/30 shrink-0 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 bg-white border-t border-[#DDF7FF] flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about Laser Car Wash..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-[#DDF7FF] focus:border-[#1677FF] focus:outline-none text-xs sm:text-sm bg-[#F8FCFF] text-[#071B33]"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="w-10 h-10 rounded-xl bg-[#1677FF] text-white flex items-center justify-center hover:bg-[#071B33] disabled:opacity-40 transition-colors shrink-0 shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
