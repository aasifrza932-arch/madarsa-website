import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

export const FloatingActions: React.FC = () => {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end pointer-events-auto">
      
      {/* Floating WhatsApp Button */}
      <a
        href={`${MADARSA_INFO.whatsappUrl}?text=${encodeURIComponent('السلام عليكم، مجھے مدرسہ کے بارے میں معلومات چاہیے۔')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact on WhatsApp"
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center text-2xl shadow-2xl hover:scale-110 active:scale-95 transition-all duration-200 border-2 border-white ring-4 ring-emerald-500/20 group relative"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
        
        {/* Tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-emerald-950 text-amber-300 text-xs font-bold font-urdu whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg border border-amber-400/30">
          WhatsApp پر رابطہ کریں
        </span>
      </a>

      {/* Back to Top Button */}
      {showBackTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="w-11 h-11 rounded-full bg-emerald-900 hover:bg-emerald-800 text-amber-300 flex items-center justify-center text-lg shadow-xl hover:scale-110 active:scale-95 transition-all border border-amber-400/40"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
};
