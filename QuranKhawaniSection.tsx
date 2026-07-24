import React from 'react';
import { BookOpen, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white relative overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-50/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Main About Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>ABOUT OUR MADRASA</span>
            </div>

            {/* Urdu Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-emerald-950 font-urdu leading-tight">
              ہمارے مدرسے کے بارے میں
            </h2>

            {/* Urdu Description Lines */}
            <div className="space-y-4 text-slate-700 font-urdu text-lg leading-relaxed">
              <p className="p-4 rounded-xl bg-slate-50 border-r-4 border-emerald-600 text-slate-800">
                مدرسہ رضویہ تیغیہ اکرام العلوم ایک دینی و تعلیمی ادارہ ہے جہاں بچوں کو قرآن مجید، اردو اور بنیادی اسلامی تعلیمات سکھائی جاتی ہیں۔
              </p>

              <p className="text-base text-slate-600 font-sans leading-relaxed">
                Madarsa Razwiya Teghiya Ikramul Uloom is a dedicated Islamic educational institute located in Sector 8, Noida. We impart Holy Quran recitation, memorization, Urdu language, and foundational Islamic moral values to children.
              </p>

              <p>
                مقامی بچوں کے ساتھ ساتھ باہر سے آنے والے طلبہ کے لیے رہنے اور کھانے پینے کی سہولت بھی موجود ہے۔
              </p>

              <p>
                ہمارا مقصد بچوں کو قرآن کی تعلیم کے ساتھ ساتھ دینی علم، اخلاق اور اسلامی تربیت فراہم کرنا ہے۔
              </p>
            </div>

            {/* Feature Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>دینی و اخلاقی تربیت (Moral Values)</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>تجوید کے ساتھ قرآنی تعلیم</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>اردو پڑھنا اور لکھنا</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>ہاسٹل اور کھانے کا انتظام</span>
              </div>
            </div>

            {/* Learn More Link */}
            <div className="pt-2">
              <a
                href="#education"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-300 font-bold text-sm transition-all shadow-md hover:gap-3"
              >
                <span>مزید جانیں (View Courses)</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Highlight Box */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-950 to-emerald-900 p-8 text-white shadow-2xl border border-amber-400/30 overflow-hidden">
              
              {/* Decorative Geometric Ornament */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="w-16 h-16 rounded-2xl bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center justify-center text-3xl mb-6 shadow-lg">
                📖
              </div>

              <h3 className="text-2xl font-bold text-amber-300 font-urdu mb-3">
                علم کی روشنی
              </h3>

              <p className="text-emerald-100 font-urdu text-lg leading-relaxed mb-6">
                قرآن کی تعلیم، دینی علم اور اچھی تربیت کے ذریعے بہتر مستقبل کی بنیاد۔
              </p>

              <div className="pt-4 border-t border-emerald-800 flex items-center justify-between text-xs text-emerald-300 font-sans">
                <span>Sector 8, Noida</span>
                <span className="font-urdu font-bold text-amber-300">مدرسہ رضویہ تیغیہ</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
