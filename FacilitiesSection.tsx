import React from 'react';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

export const QuickInfo: React.FC = () => {
  return (
    <section className="relative z-20 -mt-8 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Address Box */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border border-slate-100 flex items-start gap-4 hover:shadow-xl transition-shadow group">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-200 group-hover:scale-110 transition-transform">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider font-sans block">
              Address / پتہ
            </span>
            <strong className="text-sm font-bold text-slate-800 block mt-0.5 leading-snug">
              Sector 8, Noida, Uttar Pradesh – 201301
            </strong>
            <span className="text-xs text-slate-500 block mt-1">
              Near C-96
            </span>
          </div>
        </div>

        {/* Phone Box */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border border-slate-100 flex items-start gap-4 hover:shadow-xl transition-shadow group">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200 group-hover:scale-110 transition-transform">
            <Phone className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider font-sans block">
              Call Us / رابطہ کریں
            </span>
            <a
              href={`tel:${MADARSA_INFO.phoneClean}`}
              className="text-base font-bold text-emerald-700 hover:text-emerald-800 block mt-0.5 transition-colors"
            >
              +91 7737704023
            </a>
            <span className="text-xs text-slate-500 block mt-1">
              Direct Phone Call
            </span>
          </div>
        </div>

        {/* WhatsApp Box */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border border-slate-100 flex items-start gap-4 hover:shadow-xl transition-shadow group">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200 group-hover:scale-110 transition-transform">
            <MessageCircle className="w-6 h-6 fill-current text-emerald-600" />
          </div>
          <div>
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider font-sans block">
              WhatsApp / واٹس ایپ
            </span>
            <a
              href={`${MADARSA_INFO.whatsappUrl}?text=${encodeURIComponent('السلام علیکم، مجھے معلومات چاہیے۔')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-bold text-emerald-600 hover:text-emerald-700 block mt-0.5 transition-colors"
            >
              Chat With Us →
            </a>
            <span className="text-xs text-slate-500 block mt-1">
              Instant Reply
            </span>
          </div>
        </div>

        {/* Timings Box */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border border-slate-100 flex items-start gap-4 hover:shadow-xl transition-shadow group">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-200 group-hover:scale-110 transition-transform">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider font-sans block">
              Study Hours / تعلیمی اوقات
            </span>
            <strong className="text-sm font-bold text-slate-800 block mt-0.5">
              7:00 AM – 10:00 AM
            </strong>
            <span className="text-xs text-emerald-700 font-medium block mt-0.5">
              2:00 PM – 4:00 PM
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
