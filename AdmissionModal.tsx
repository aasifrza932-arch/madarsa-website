import React from 'react';
import { DONATION_ITEMS, MADARSA_INFO } from '../data/content';
import { Heart, Coins, BookOpen, Grid, Layers, Sparkles, MessageCircle } from 'lucide-react';

interface DonationSectionProps {
  onOpenDonationModal: () => void;
}

export const DonationSection: React.FC<DonationSectionProps> = ({ onOpenDonationModal }) => {
  return (
    <section id="donation" className="py-16 lg:py-24 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white relative overflow-hidden border-y border-amber-500/20">
      
      {/* Background Star Lights */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Label */}
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-900 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
          <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>SUPPORT ISLAMIC EDUCATION</span>
        </span>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-amber-300 font-urdu leading-tight mb-4">
          آپ کا تعاون، دین کی خدمت
        </h2>

        <p className="text-emerald-100 font-urdu text-xl leading-relaxed max-w-2xl mx-auto mb-8">
          آپ مدرسے کی دینی و تعلیمی خدمت میں اپنی استطاعت کے مطابق تعاون کر سکتے ہیں۔
        </p>

        {/* Items Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-10">
          {DONATION_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-emerald-900/80 border border-emerald-700/80 hover:border-amber-400/60 p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg hover:bg-emerald-800/80 transition-all hover:-translate-y-1 group"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {item.id === 'financial' && '💰'}
                {item.id === 'mats' && '🧎'}
                {item.id === 'carpets' && '🕌'}
                {item.id === 'quran-copies' && '📖'}
                {item.id === 'urdu-books' && '📚'}
                {item.id === 'rehal' && '📜'}
              </div>
              <strong className="font-urdu text-amber-300 text-lg block leading-snug">
                {item.titleUrdu}
              </strong>
              <small className="text-[10px] text-emerald-200 uppercase font-sans font-semibold tracking-wider mt-0.5">
                {item.titleEnglish}
              </small>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onOpenDonationModal}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-emerald-950 font-extrabold text-base shadow-xl flex items-center gap-2.5 transition-all hover:scale-105"
          >
            <span>🤲 تعاون کے لیے رابطہ کریں (Donate & Contribute)</span>
          </button>

          <a
            href={`${MADARSA_INFO.whatsappUrl}?text=${encodeURIComponent('السلام علیکم، میں مدرسہ کی خدمت کے لیے تعاون کرنا چاہتا ہوں۔ براہ کرم رہنمائی فرمائیں۔')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base shadow-xl flex items-center gap-2.5 transition-all hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>WhatsApp پر رابطہ</span>
          </a>
        </div>

        <p className="text-xs text-emerald-300/80 mt-6 font-sans">
          May Allah bless and accept your support for Sadqa-e-Jariya.
        </p>

      </div>
    </section>
  );
};
