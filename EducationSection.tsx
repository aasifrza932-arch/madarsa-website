import React from 'react';
import { Phone, MessageCircle, ArrowRight, Sparkles, BookOpen, HeartHandshake } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

interface HeroProps {
  onOpenAdmissionModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAdmissionModal }) => {
  return (
    <section id="home" className="relative bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 text-white overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-emerald-800">
      
      {/* Decorative Background Islamic Star Geometrics */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:24px_24px]"></div>
      <div className="absolute -top-36 -right-36 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-36 -left-36 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Bismillah Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-800/80 border border-amber-400/40 text-amber-300 shadow-md">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-arabic text-lg sm:text-xl font-bold tracking-widest">
                {MADARSA_INFO.bismillah}
              </span>
            </div>

            {/* Urdu Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-amber-300 font-urdu leading-relaxed drop-shadow-md">
              {MADARSA_INFO.nameUrdu}
            </h1>

            {/* English Main Sub-Heading */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-wider font-sans uppercase">
              MADARSA RAZWIYA TEGHIYA
              <span className="block text-emerald-300 mt-1">IKRAMUL ULOOM</span>
            </h2>

            {/* Divider Line */}
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full mx-auto lg:mx-0"></div>

            {/* Urdu Tagline */}
            <p className="text-xl sm:text-2xl font-bold text-emerald-100 font-urdu tracking-wide">
              {MADARSA_INFO.taglineUrdu}
            </p>

            {/* English Subtitle */}
            <p className="text-sm sm:text-base text-emerald-200/90 font-medium font-sans">
              {MADARSA_INFO.taglineEnglish} • Sector 8, Noida
            </p>

            {/* Action CTA Buttons */}
            <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
              
              {/* WhatsApp Button */}
              <a
                href={`${MADARSA_INFO.whatsappUrl}?text=${encodeURIComponent('السلام علیکم، مجھے مدرسہ رضویہ تیغیہ اکرام العلوم کے بارے میں معلومات چاہیے۔')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-lg shadow-emerald-950/50 hover:shadow-emerald-500/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>💬 WhatsApp پر رابطہ کریں</span>
              </a>

              {/* Call Button */}
              <a
                href={`tel:${MADARSA_INFO.phoneClean}`}
                className="px-5 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-emerald-950 font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-lg shadow-amber-950/50 transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5" />
                <span>📞 Call Now</span>
              </a>

              {/* Admission Button */}
              <button
                onClick={onOpenAdmissionModal}
                className="px-5 py-3.5 rounded-xl bg-emerald-800/80 hover:bg-emerald-800 text-amber-200 font-semibold text-sm sm:text-base border border-amber-400/40 flex items-center gap-2 shadow-md transition-all hover:-translate-y-0.5"
              >
                <BookOpen className="w-5 h-5 text-amber-400" />
                <span>داخلے کے لیے رابطہ کریں</span>
              </button>

            </div>

            {/* Quick Location Pills */}
            <div className="pt-2 flex flex-wrap justify-center lg:justify-start items-center gap-3 text-xs text-emerald-300">
              <span className="px-3 py-1.5 rounded-lg bg-emerald-900/80 border border-emerald-800 flex items-center gap-1.5">
                📍 Sector 8, Noida (Near C-96)
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-900/80 border border-emerald-800 flex items-center gap-1.5">
                🕒 Morning: 7-10 AM | Afternoon: 2-4 PM
              </span>
            </div>

          </div>

          {/* Right Visual Mosque Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            
            <div className="relative w-full max-w-sm sm:max-w-md p-6 rounded-3xl bg-gradient-to-b from-emerald-900/90 to-emerald-950/90 border border-amber-400/30 shadow-2xl backdrop-blur-md text-center">
              
              {/* Mosque Art Container */}
              <div className="relative h-64 sm:h-72 w-full flex flex-col items-center justify-end overflow-hidden pt-6">
                
                {/* Crescent Moon */}
                <div className="absolute top-2 text-amber-300 text-4xl sm:text-5xl animate-pulse-glow drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]">
                  ☪
                </div>

                {/* Mosque Dome */}
                <div className="relative z-10 w-36 h-28 sm:w-44 sm:h-32 bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 rounded-t-full border-t-2 border-amber-200 shadow-xl flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full border-2 border-amber-200/50 flex items-center justify-center text-emerald-950 font-extrabold text-xl font-arabic">
                    ﷲ
                  </div>
                </div>

                {/* Mosque Body & Door */}
                <div className="relative z-10 w-52 sm:w-60 h-28 bg-emerald-800 border-x-2 border-t border-amber-400/50 flex items-end justify-center rounded-t-lg shadow-2xl">
                  {/* Mosque Arched Door */}
                  <div className="w-16 h-20 bg-emerald-950 rounded-t-full border-2 border-amber-400/80 flex items-center justify-center text-amber-300 font-arabic text-2xl font-bold shadow-inner">
                    <span>ﷲ</span>
                  </div>
                </div>

                {/* Left Minaret */}
                <div className="absolute bottom-0 left-4 sm:left-8 w-8 sm:w-10 h-48 sm:h-56 bg-emerald-800 border border-amber-400/40 rounded-t-xl flex flex-col items-center justify-between py-2 shadow-lg">
                  <div className="w-4 h-6 bg-amber-400 rounded-t-full text-emerald-950 font-bold text-[10px] flex items-center justify-center">
                    ☪
                  </div>
                  <div className="w-full h-1 bg-amber-400/50"></div>
                  <div className="w-full h-1 bg-amber-400/50"></div>
                </div>

                {/* Right Minaret */}
                <div className="absolute bottom-0 right-4 sm:right-8 w-8 sm:w-10 h-48 sm:h-56 bg-emerald-800 border border-amber-400/40 rounded-t-xl flex flex-col items-center justify-between py-2 shadow-lg">
                  <div className="w-4 h-6 bg-amber-400 rounded-t-full text-emerald-950 font-bold text-[10px] flex items-center justify-center">
                    ☪
                  </div>
                  <div className="w-full h-1 bg-amber-400/50"></div>
                  <div className="w-full h-1 bg-amber-400/50"></div>
                </div>

              </div>

              {/* Caption */}
              <div className="mt-4 pt-3 border-t border-emerald-800/80">
                <p className="text-xl font-bold text-amber-300 font-urdu tracking-widest">
                  علم • عمل • اخلاق
                </p>
                <p className="text-xs text-emerald-200/80 font-sans mt-0.5">
                  Knowledge • Practice • Character
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
