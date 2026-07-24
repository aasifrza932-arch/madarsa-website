import React, { useState } from 'react';
import { FAQS } from '../data/content';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-urdu leading-tight">
            اکثر پوچھے گئے سوالات
          </h2>
          <p className="text-slate-600 text-sm font-sans">
            Frequently Asked Questions About Admissions, Hostel & Classes
          </p>
        </div>

        {/* FAQ List Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all border ${
                  isOpen
                    ? 'bg-emerald-50/80 border-emerald-300 shadow-md'
                    : 'bg-slate-50 border-slate-200/80 hover:bg-slate-100/80'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-right p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex-1 text-right">
                    <span className="text-xl sm:text-2xl font-bold text-emerald-950 font-urdu block leading-snug">
                      {faq.questionUrdu}
                    </span>
                    <span className="text-xs text-slate-500 font-sans mt-1 block">
                      {faq.questionEnglish}
                    </span>
                  </div>

                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-emerald-900 transition-transform ${isOpen ? 'bg-amber-400 text-emerald-950 rotate-180' : 'bg-emerald-100'}`}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-0 text-right border-t border-emerald-200/50 mt-2">
                    <p className="text-lg font-medium text-slate-800 font-urdu leading-relaxed pt-3">
                      {faq.answerUrdu}
                    </p>
                    <p className="text-xs text-emerald-800 font-sans mt-2">
                      {faq.answerEnglish}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
