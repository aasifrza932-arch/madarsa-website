import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/content';
import { GalleryImage } from '../types';
import { Maximize2, Sparkles, Building2, GraduationCap, BookOpen, Home, Image as ImageIcon } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  const categories = [
    { id: 'all', labelUrdu: 'تمام تصاویر', labelEnglish: 'All' },
    { id: 'madarsa', labelUrdu: 'مدرسہ', labelEnglish: 'Madarsa' },
    { id: 'classroom', labelUrdu: 'کلاس روم', labelEnglish: 'Classroom' },
    { id: 'quran', labelUrdu: 'قرآن تعلیم', labelEnglish: 'Quran Study' },
    { id: 'hostel', labelUrdu: 'ہاسٹل', labelEnglish: 'Hostel' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            GALLERY
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-urdu leading-tight">
            گيلری
          </h2>
          <p className="text-slate-600 text-sm font-urdu text-base">
            مدرسے اور تعلیمی سرگرمیوں کی دلکش تصاویر
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-900 text-amber-300 shadow-md scale-105 border border-amber-400/40'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span className="font-urdu text-sm ml-1">{cat.labelUrdu}</span>
              <span className="font-sans text-[11px] opacity-80">({cat.labelEnglish})</span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="group relative rounded-2xl bg-gradient-to-br from-emerald-900 via-emerald-950 to-emerald-900 border border-emerald-800 p-8 h-64 flex flex-col items-center justify-center text-white text-center cursor-pointer shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-amber-400/5 group-hover:bg-amber-400/10 transition-colors"></div>

              {/* Icon / Emblem */}
              <div className="w-20 h-20 rounded-full bg-emerald-800/80 border border-amber-400/40 flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform shadow-inner">
                {item.category === 'madarsa' && '🕌'}
                {item.category === 'classroom' && '📚'}
                {item.category === 'quran' && '📖'}
                {item.category === 'hostel' && '🏠'}
              </div>

              {/* Title Urdu */}
              <h3 className="text-xl font-bold text-amber-300 font-urdu mb-1 relative z-10">
                {item.titleUrdu}
              </h3>

              {/* Title English */}
              <p className="text-xs text-emerald-200 font-sans relative z-10">
                {item.titleEnglish}
              </p>

              {/* Hover overlay icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-emerald-800/80 text-amber-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-emerald-950 border border-amber-400/40 rounded-3xl max-w-lg w-full p-8 text-white text-center relative shadow-2xl">
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-emerald-900 text-amber-300 flex items-center justify-center text-lg hover:bg-emerald-800"
            >
              ✕
            </button>

            <div className="text-7xl mb-6">
              {activeImage.category === 'madarsa' && '🕌'}
              {activeImage.category === 'classroom' && '📚'}
              {activeImage.category === 'quran' && '📖'}
              {activeImage.category === 'hostel' && '🏠'}
            </div>

            <h3 className="text-3xl font-bold text-amber-300 font-urdu mb-2">
              {activeImage.titleUrdu}
            </h3>

            <p className="text-sm font-semibold text-emerald-200 font-sans mb-4">
              {activeImage.titleEnglish} • Sector 8 Noida
            </p>

            <p className="text-xs text-emerald-300/80 bg-emerald-900/60 p-3 rounded-xl border border-emerald-800 font-urdu">
              مدرسہ رضویہ تیغیہ اکرام العلوم میں طلبہ کے لیے معیاری تعلیمی و باحجاب و دینی ماحول فراہم کیا جاتا ہے۔
            </p>

            <div className="mt-6">
              <button
                onClick={() => setActiveImage(null)}
                className="px-6 py-2.5 rounded-xl bg-amber-400 text-emerald-950 font-bold text-sm"
              >
                بند کریں (Close)
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
