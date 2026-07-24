import React from 'react';
import { STATS } from '../data/content';
import { Users, Home, Clock, Award } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users': return <Users className="w-8 h-8 text-emerald-700" />;
      case 'Home': return <Home className="w-8 h-8 text-emerald-700" />;
      case 'Clock': return <Clock className="w-8 h-8 text-emerald-700" />;
      case 'Award': return <Award className="w-8 h-8 text-amber-600" />;
      default: return <Users className="w-8 h-8 text-emerald-700" />;
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-emerald-50 via-white to-slate-50 border-y border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-md border border-emerald-100/80 flex flex-col items-center text-center hover:shadow-xl hover:border-amber-300 transition-all hover:-translate-y-1 group"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-4 group-hover:bg-amber-100 group-hover:scale-110 transition-all shadow-inner">
                {getIcon(stat.icon)}
              </div>

              {/* Number */}
              <div className="flex items-baseline gap-0.5 mb-1">
                <span className="text-4xl sm:text-5xl font-extrabold text-emerald-900 tracking-tight">
                  {stat.count}
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-500">
                  {stat.suffix}
                </span>
              </div>

              {/* Urdu Label */}
              <h3 className="text-xl font-bold text-slate-800 font-urdu mb-1">
                {stat.labelUrdu}
              </h3>

              {/* English Sublabel */}
              <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider font-sans">
                {stat.labelEnglish}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
