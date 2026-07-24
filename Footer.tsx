import React from 'react';
import { MessageCircle, GraduationCap, Phone, CheckCircle2 } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

interface AdmissionSectionProps {
  onOpenAdmissionModal: () => void;
}

export const AdmissionSection: React.FC<AdmissionSectionProps> = ({ onOpenAdmissionModal }) => {
  return (
    <section className="py-16 lg:py-20 bg-emerald-50 border-y border-emerald-100 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-950 to-emerald-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl border border-amber-400/30 text-center relative overflow-hidden">
          
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-800 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 border border-amber-400/30">
            ADMISSION ENQUIRY
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-amber-300 font-urdu leading-tight mb-4">
            داخلے کے لیے رابطہ کریں
          </h2>

          <p className="text-emerald-100 font-urdu text-xl leading-relaxed max-w-2xl mx-auto mb-3">
            داخلے یا مدرسے کی تعلیم کے بارے میں معلومات کے لیے WhatsApp پر رابطہ کریں۔
          </p>

          <p className="text-xs sm:text-sm text-emerald-300 font-sans max-w-xl mx-auto mb-8">
            Admissions open for Quran Nazra, Hifz, Urdu Reading & Writing for children of all age groups.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenAdmissionModal}
              className="px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold text-base shadow-xl flex items-center gap-2.5 transition-all hover:scale-105"
            >
              <GraduationCap className="w-5 h-5" />
              <span>📱 داخلے کے لیے فارم / رابطہ کریں</span>
            </button>

            <a
              href={`${MADARSA_INFO.whatsappUrl}?text=${encodeURIComponent('السلام علیکم، مجھے مدرسہ میں داخلے کے بارے میں معلومات چاہیے۔')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base shadow-xl flex items-center gap-2.5 transition-all hover:scale-105"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-emerald-800/80 flex flex-wrap justify-center gap-6 text-xs text-emerald-200">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              Morning & Afternoon Batches
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              Hostel Facility Available
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              Qualified Tajweed Teachers
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
