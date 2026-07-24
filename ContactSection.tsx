import React from 'react';
import { MessageCircle, CheckCircle, Sparkles, BookOpen } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

interface QuranKhawaniProps {
  onOpenQuranKhwaniModal: () => void;
}

export const QuranKhawaniSection: React.FC<QuranKhawaniProps> = ({ onOpenQuranKhwaniModal }) => {
  return (
    <section id="quran-khawani" className="py-16 lg:py-24 bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 text-white relative overflow-hidden border-y border-emerald-800">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-800 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>QURAN KHAWANI SERVICES</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-urdu leading-tight">
              قرآن خوانی و تلاوت
            </h2>

            <h3 className="text-xl sm:text-2xl font-bold text-emerald-100 font-sans tracking-wide">
              Quran Khwani & Surah Baqarah Recitation
            </h3>

            <p className="text-emerald-200 font-urdu text-xl leading-relaxed">
              قرآن خوانی اور سورۂ بقرہ کی تلاوت کے لیے رابطہ کیا جا سکتا ہے۔
            </p>

            {/* List Services */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-right lg:text-right font-urdu text-lg pt-2">
              
              <div className="flex items-center justify-end lg:justify-start gap-3 p-3 rounded-xl bg-emerald-900/80 border border-emerald-800">
                <span className="text-amber-300 font-bold">قرآن خوانی</span>
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              </div>

              <div className="flex items-center justify-end lg:justify-start gap-3 p-3 rounded-xl bg-emerald-900/80 border border-emerald-800">
                <span className="text-amber-300 font-bold">سورۂ بقرہ کی تلاوت</span>
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              </div>

              <div className="flex items-center justify-end lg:justify-start gap-3 p-3 rounded-xl bg-emerald-900/80 border border-emerald-800">
                <span className="text-amber-300 font-bold">گھر پر قرآن خوانی</span>
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              </div>

              <div className="flex items-center justify-end lg:justify-start gap-3 p-3 rounded-xl bg-emerald-900/80 border border-emerald-800">
                <span className="text-amber-300 font-bold">دکان یا کاروباری جگہ پر قرآن خوانی</span>
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              </div>

            </div>

            {/* Buttons */}
            <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-3">
              <a
                href={`${MADARSA_INFO.whatsappUrl}?text=${encodeURIComponent('السلام علیکم، مجھے قرآن خوانی اور سورۂ بقرہ کی تلاوت کے بارے میں معلومات چاہیے۔')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-lg transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>WhatsApp پر رابطہ کریں</span>
              </a>

              <button
                onClick={onOpenQuranKhwaniModal}
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold text-sm sm:text-base flex items-center gap-2 shadow-lg transition-all hover:scale-105"
              >
                <BookOpen className="w-5 h-5" />
                <span>درخواست بھیجیں (Request Khwani)</span>
              </button>
            </div>

          </div>

          {/* Right Quran Calligraphy Art Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-emerald-950 p-8 shadow-2xl flex flex-col items-center justify-center border-4 border-amber-200 text-center group hover:scale-105 transition-transform">
              <div className="text-7xl sm:text-8xl mb-2 drop-shadow-md">
                📖
              </div>
              <span className="font-arabic text-4xl sm:text-5xl font-extrabold tracking-widest text-emerald-950 mt-1">
                اقْرَأْ
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-900 mt-2 font-sans">
                Recite in the Name of Allah
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
