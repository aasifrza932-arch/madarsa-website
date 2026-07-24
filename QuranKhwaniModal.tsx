import React from 'react';
import { Sparkles } from 'lucide-react';

export const QuoteBanner: React.FC = () => {
  return (
    <section className="py-14 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white border-y border-amber-400/30 text-center relative overflow-hidden">
      
      {/* Decorative Blur */}
      <div className="absolute inset-0 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] opacity-10 [background-size:20px_20px]"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 space-y-4">
        
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800 text-amber-300 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>HOLY QURAN VERSE</span>
        </div>

        {/* Verse Arabic */}
        <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-amber-300 font-arabic tracking-wider leading-relaxed drop-shadow-md">
          وَقُلْ رَبِّ زِدْنِي عِلْمًا
        </div>

        {/* Urdu Translation */}
        <p className="text-xl sm:text-2xl font-bold text-emerald-100 font-urdu">
          اور کہو: اے میرے رب! میرے علم میں اضافہ فرما۔
        </p>

        {/* English Translation */}
        <p className="text-xs sm:text-sm text-emerald-300 font-sans italic">
          "And say: My Lord, increase me in knowledge." — Surah Taha [20:114]
        </p>

      </div>
    </section>
  );
};
