import React from 'react';
import { Clock, Home, Utensils, BookOpen, Sun, Sunrise } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

export const FacilitiesSection: React.FC = () => {
  return (
    <section id="facilities" className="py-16 lg:py-24 bg-emerald-50/60 border-y border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Timings Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-emerald-100 flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
                DAILY CLASS TIMINGS
              </span>

              <h2 className="text-3xl font-extrabold text-emerald-950 font-urdu mb-6">
                تعلیمی اوقات
              </h2>

              <div className="space-y-4">
                
                {/* Morning Session */}
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 text-2xl shadow-sm">
                    🌅
                  </div>
                  <div>
                    <strong className="text-lg font-bold text-amber-900 font-urdu block">
                      صبح کا وقت
                    </strong>
                    <span className="text-xl font-extrabold text-emerald-900 block my-0.5">
                      {MADARSA_INFO.morningTime}
                    </span>
                    <span className="text-xs font-medium text-slate-600 font-sans block">
                      Morning Quranic & Urdu Session
                    </span>
                  </div>
                </div>

                {/* Afternoon Session */}
                <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-2xl shadow-sm">
                    ☀️
                  </div>
                  <div>
                    <strong className="text-lg font-bold text-emerald-950 font-urdu block">
                      دوپہر کا وقت
                    </strong>
                    <span className="text-xl font-extrabold text-emerald-900 block my-0.5">
                      {MADARSA_INFO.afternoonTime}
                    </span>
                    <span className="text-xs font-medium text-slate-600 font-sans block">
                      Afternoon Revision & Islamic Practice
                    </span>
                  </div>
                </div>

              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 font-sans">
              * Classes run 6 days a week with regular attendance tracking.
            </div>
          </div>

          {/* Hostel Card */}
          <div className="lg:col-span-7 bg-gradient-to-br from-emerald-900 via-emerald-950 to-emerald-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-400/30 flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-800 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider mb-3">
                HOSTEL & FOOD FACILITY
              </span>

              <h2 className="text-3xl font-extrabold text-amber-300 font-urdu mb-4">
                رہائش و طعام کی سہولت
              </h2>

              <p className="text-emerald-100 font-urdu text-lg leading-relaxed mb-3">
                باہر سے آنے والے بچوں کے لیے مدرسے میں رہائش اور کھانے پینے کی سہولت موجود ہے۔
              </p>

              <p className="text-emerald-200/90 font-urdu text-base mb-6">
                اس وقت تقریباً <span className="font-extrabold text-amber-300 text-xl mx-1">10</span> طلبہ مدرسے کے ہاسٹل میں مقیم ہیں اور حفظ و ناظرہ کی تعلیم حاصل کر رہے ہیں۔
              </p>

              {/* Icons Breakdown */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
                
                <div className="bg-emerald-800/80 border border-amber-400/20 p-4 rounded-2xl text-center">
                  <div className="text-3xl mb-1">🏠</div>
                  <small className="font-urdu text-amber-300 font-bold block text-sm">رہائش</small>
                  <b className="font-sans text-[11px] text-emerald-200 block uppercase font-medium">Accommodation</b>
                </div>

                <div className="bg-emerald-800/80 border border-amber-400/20 p-4 rounded-2xl text-center">
                  <div className="text-3xl mb-1">🍽️</div>
                  <small className="font-urdu text-amber-300 font-bold block text-sm">کھانا</small>
                  <b className="font-sans text-[11px] text-emerald-200 block uppercase font-medium">Food Facility</b>
                </div>

                <div className="bg-emerald-800/80 border border-amber-400/20 p-4 rounded-2xl text-center">
                  <div className="text-3xl mb-1">📚</div>
                  <small className="font-urdu text-amber-300 font-bold block text-sm">مطالعہ</small>
                  <b className="font-sans text-[11px] text-emerald-200 block uppercase font-medium">Study Atmosphere</b>
                </div>

              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-emerald-800/80 flex items-center justify-between text-xs text-emerald-300">
              <span>Hygienic meals & 24/7 care for hostel students</span>
              <span className="font-bold text-amber-300">Sector 8 Noida</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
