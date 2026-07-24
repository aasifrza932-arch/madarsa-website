import React from 'react';
import { BookOpen, ShieldCheck, PenTool, Home, HeartHandshake } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: '📖',
      titleUrdu: 'قرآنی تعلیم',
      titleEnglish: 'Quranic Education',
      descUrdu: 'تجوید اور مخارج کے ساتھ قرآن پاک کی ناظرہ و حفظ تعلیم۔'
    },
    {
      icon: '🕌',
      titleUrdu: 'دینی تعلیم',
      titleEnglish: 'Islamic Knowledge',
      descUrdu: 'بنیادی عقائد، نماز، اور روزمرہ کے مسنون مسائل کا علم۔'
    },
    {
      icon: '✍️',
      titleUrdu: 'اردو تعلیم',
      titleEnglish: 'Urdu Reading & Writing',
      descUrdu: 'اردو زبان پڑھنے اور خوبصورت خوشخطی سے لکھنے کی مشق۔'
    },
    {
      icon: '🏠',
      titleUrdu: 'رہائش و طعام',
      titleEnglish: 'Hostel & Food Facility',
      descUrdu: 'مقیم طلبہ کے لیے محفوظ ہاسٹل اور صحت بخش طعام۔'
    },
    {
      icon: '🤝',
      titleUrdu: 'اخلاقی تربیت',
      titleEnglish: 'Character Building',
      descUrdu: 'حسنِ اخلاق، ادب اور اسلامی معاشرتی تربیت۔'
    }
  ];

  return (
    <section className="py-16 lg:py-20 bg-emerald-950 text-white relative overflow-hidden">
      
      {/* Background Star Mosaic */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-900 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            WHY CHOOSE US?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-urdu leading-tight">
            والدین ہم پر اعتماد کیوں کریں؟
          </h2>
          <p className="text-emerald-200 text-sm font-sans">
            Why Parents Trust Madarsa Razwiya Teghiya Ikramul Uloom For Their Children
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="bg-emerald-900/70 border border-emerald-800 hover:border-amber-400/50 rounded-2xl p-6 text-center hover:bg-emerald-900 transition-all hover:-translate-y-1 shadow-lg group flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-800 border border-amber-400/30 flex items-center justify-center text-3xl mx-auto mb-4 group-hover:scale-110 group-hover:bg-amber-400/20 transition-all shadow-md">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-amber-300 font-urdu mb-1">
                  {item.titleUrdu}
                </h3>
                <p className="text-xs font-bold text-emerald-300 uppercase tracking-wider font-sans mb-3">
                  {item.titleEnglish}
                </p>
              </div>
              <p className="text-xs text-emerald-100/90 font-urdu leading-relaxed">
                {item.descUrdu}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
