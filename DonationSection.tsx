import React from 'react';
import { Phone, MessageCircle, User, Award, ShieldCheck } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

export const PrincipalSection: React.FC = () => {
  return (
    <section className="py-16 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-2xl border border-amber-400/30 relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
          
          {/* Decorative Pattern */}
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none"></div>

          {/* Avatar Icon */}
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-emerald-950 flex items-center justify-center text-6xl shadow-xl shrink-0 border-4 border-amber-200/50">
            👤
          </div>

          {/* Principal Info */}
          <div className="text-center md:text-left space-y-3 flex-1">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>SADARUL MUDARRISIN / PRINCIPAL</span>
            </div>

            <h2 className="text-3xl font-extrabold text-amber-300 font-urdu">
              {MADARSA_INFO.principalTitleUrdu}
            </h2>

            <h3 className="text-2xl sm:text-3xl font-bold font-urdu text-white">
              {MADARSA_INFO.principalUrdu}
            </h3>

            <h4 className="text-sm font-extrabold text-emerald-300 tracking-wider font-sans uppercase">
              {MADARSA_INFO.principalEnglish}
            </h4>

            <div className="pt-1">
              <a
                href={`tel:${MADARSA_INFO.phoneClean}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-amber-300 font-bold text-sm border border-amber-400/30 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>+91 7737704023</span>
              </a>
            </div>

            <div className="pt-2 border-t border-emerald-800/80">
              <p className="text-lg font-bold text-emerald-100 font-urdu">
                دینی تعلیم و تربیت کے لیے وقف
              </p>
              <small className="text-xs text-emerald-300 font-sans block mt-0.5">
                Dedicated to Islamic Education and Character Building
              </small>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
