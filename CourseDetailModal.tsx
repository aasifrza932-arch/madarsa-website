import React from 'react';
import { Phone, MapPin, MessageCircle, Heart, ArrowUp } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-emerald-950 text-white pt-16 pb-8 border-t border-emerald-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-emerald-800/80">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center text-2xl font-bold shrink-0">
                🕌
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-300 font-urdu leading-tight">
                  {MADARSA_INFO.nameUrdu}
                </h3>
                <p className="text-xs font-bold text-emerald-300 uppercase tracking-wider font-sans">
                  {MADARSA_INFO.nameEnglish}
                </p>
              </div>
            </div>

            <p className="text-emerald-200 font-urdu text-base leading-relaxed">
              {MADARSA_INFO.taglineUrdu}
            </p>

            <p className="text-xs text-emerald-300/80 font-sans leading-relaxed">
              Providing Quran Nazra, Quran Hifz, Urdu Reading & Writing, and moral Islamic upbringing for students in Sector 8, Noida.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={`tel:${MADARSA_INFO.phoneClean}`}
                className="p-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-300 border border-emerald-700 transition-colors"
                title="Call Us"
              >
                <Phone className="w-4 h-4" />
              </a>

              <a
                href={`${MADARSA_INFO.whatsappUrl}?text=${encodeURIComponent('السلام عليكم!')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                title="WhatsApp Us"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>

              <a
                href={MADARSA_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-300 border border-emerald-700 transition-colors"
                title="Google Maps"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider font-sans">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-emerald-200 font-sans">
              <li><a href="#home" className="hover:text-amber-300 transition-colors">Home (ہوم)</a></li>
              <li><a href="#about" className="hover:text-amber-300 transition-colors">About Us (ہمارے بارے میں)</a></li>
              <li><a href="#education" className="hover:text-amber-300 transition-colors">Education & Courses (تعلیم)</a></li>
              <li><a href="#facilities" className="hover:text-amber-300 transition-colors">Facilities & Hostel (سہولیات)</a></li>
              <li><a href="#quran-khawani" className="hover:text-amber-300 transition-colors">Quran Khwani (قرآن خوانی)</a></li>
              <li><a href="#gallery" className="hover:text-amber-300 transition-colors">Gallery (گیلری)</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider font-sans">
              Contact Us
            </h4>
            
            <div className="space-y-2 text-xs sm:text-sm text-emerald-200 font-sans">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Sector 8, Noida, Uttar Pradesh – 201301 (Near C-96)</span>
              </p>

              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${MADARSA_INFO.phoneClean}`} className="hover:text-amber-300 transition-colors font-bold text-amber-300">
                  +91 7737704023
                </a>
              </p>

              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`${MADARSA_INFO.whatsappUrl}`} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">
                  WhatsApp Direct Chat
                </a>
              </p>
            </div>

            <div className="pt-2">
              <span className="text-xs text-amber-300/90 font-urdu font-bold block">
                صدر المدرسین: حافظ تاجگیر اشفاقی
              </span>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 text-center text-xs text-emerald-400 font-sans flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {currentYear} Madarsa Razwiya Teghiya Ikramul Uloom. All Rights Reserved.</p>
          <p className="font-urdu text-sm text-amber-300">مدرسہ رضویہ تیغیہ اکرام العلوم • نوئیڈا</p>
        </div>

      </div>
    </footer>
  );
};
