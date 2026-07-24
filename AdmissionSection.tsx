import React from 'react';
import { COURSES } from '../data/content';
import { CourseItem } from '../types';
import { BookOpen, ChevronRight, Info } from 'lucide-react';

interface EducationSectionProps {
  onSelectCourse: (course: CourseItem) => void;
  onOpenAdmissionModal: () => void;
}

export const EducationSection: React.FC<EducationSectionProps> = ({ onSelectCourse, onOpenAdmissionModal }) => {
  return (
    <section id="education" className="py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            WHAT WE TEACH
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-urdu leading-tight">
            ہم کیا تعلیم دیتے ہیں
          </h2>
          <p className="text-slate-600 text-sm font-sans">
            Comprehensive Quranic, Urdu & Basic Islamic Curriculum
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {COURSES.map((course) => (
            <div
              key={course.id}
              onClick={() => onSelectCourse(course)}
              className="bg-white rounded-2xl p-6 shadow-md border border-slate-200/80 hover:border-amber-400 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                {/* Course Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center text-2xl group-hover:bg-amber-400 group-hover:text-emerald-950 transition-colors">
                    {course.icon === 'BookOpen' && '📖'}
                    {course.icon === 'BookmarkCheck' && '🕋'}
                    {course.icon === 'FileText' && '📚'}
                    {course.icon === 'PenTool' && '✍️'}
                    {course.icon === 'HeartHandshake' && '🕌'}
                    {course.icon === 'Sparkles' && '🤲'}
                    {course.icon === 'BookMarked' && '📜'}
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                    {course.recommendedAge || 'All Ages'}
                  </span>
                </div>

                {/* Course Title Urdu */}
                <h3 className="text-2xl font-bold text-emerald-900 font-urdu mb-1 group-hover:text-emerald-700 transition-colors">
                  {course.titleUrdu}
                </h3>

                {/* Course Title English */}
                <h4 className="text-xs font-extrabold text-amber-600 uppercase tracking-wider font-sans mb-3">
                  {course.titleEnglish}
                </h4>

                {/* Description Urdu */}
                <p className="text-sm text-slate-600 font-urdu leading-relaxed line-clamp-3 mb-4">
                  {course.descriptionUrdu}
                </p>
              </div>

              {/* Action Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700 group-hover:text-amber-600">
                <span className="flex items-center gap-1 font-sans">
                  <Info className="w-3.5 h-3.5" />
                  <span>تفصیلات دیکھیں (Syllabus)</span>
                </span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner below courses */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-950 to-emerald-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-amber-400/30">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-2xl font-bold text-amber-300 font-urdu">
              بچوں کو دینی تعلیم کے لیے داخلہ دلائیں
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200 font-sans">
              Enroll your children today for Quran Nazra, Hifz & Urdu classes in Sector 8 Noida.
            </p>
          </div>
          <button
            onClick={onOpenAdmissionModal}
            className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold text-sm shrink-0 shadow-lg transition-all hover:scale-105"
          >
            داخلے کی معلومات (Admission Guidance)
          </button>
        </div>

      </div>
    </section>
  );
};
