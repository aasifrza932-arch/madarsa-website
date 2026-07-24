import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, MapPin } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

interface HeaderProps {
  onOpenAdmissionModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAdmissionModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = [
        'home', 'about', 'education', 'facilities', 
        'quran-khawani', 'gallery', 'faq', 'donation', 'contact'
      ];
      
      const scrollPos = window.scrollY + 120;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', labelUrdu: 'ہوم', labelEnglish: 'Home', id: 'home' },
    { href: '#about', labelUrdu: 'ہمارے بارے میں', labelEnglish: 'About', id: 'about' },
    { href: '#education', labelUrdu: 'تعلیم', labelEnglish: 'Education', id: 'education' },
    { href: '#facilities', labelUrdu: 'سہولیات', labelEnglish: 'Facilities', id: 'facilities' },
    { href: '#quran-khawani', labelUrdu: 'قرآن خوانی', labelEnglish: 'Quran Khwani', id: 'quran-khawani' },
    { href: '#gallery', labelUrdu: 'گیلری', labelEnglish: 'Gallery', id: 'gallery' },
    { href: '#faq', labelUrdu: 'سوالات', labelEnglish: 'FAQ', id: 'faq' },
    { href: '#donation', labelUrdu: 'تعاون', labelEnglish: 'Donation', id: 'donation' },
    { href: '#contact', labelUrdu: 'رابطہ', labelEnglish: 'Contact', id: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 shadow-md">
      {/* Top Banner Strip */}
      <div className="bg-emerald-950 text-emerald-100 text-xs py-1.5 px-4 border-b border-emerald-800/50">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2 text-emerald-200">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="font-sans">{MADARSA_INFO.locationEnglish}</span>
          </div>
          <div className="flex items-center gap-4 text-emerald-200">
            <span className="hidden sm:inline-block font-sans">Hours: {MADARSA_INFO.morningTime} & {MADARSA_INFO.afternoonTime}</span>
            <a 
              href={`tel:${MADARSA_INFO.phoneClean}`} 
              className="flex items-center gap-1.5 text-amber-300 font-semibold hover:text-amber-200 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{MADARSA_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Nav */}
      <div className={`bg-emerald-900/95 backdrop-blur-md text-white transition-all duration-300 ${isScrolled ? 'py-2.5 shadow-xl' : 'py-3.5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          
          {/* Brand Logo & Name */}
          <a href="#home" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-emerald-950 flex items-center justify-center text-2xl shadow-lg border border-amber-300/40 group-hover:scale-105 transition-transform shrink-0">
              🕌
            </div>
            <div className="flex flex-col">
              <span className="text-amber-300 font-bold text-base sm:text-lg tracking-wide font-urdu leading-tight">
                {MADARSA_INFO.nameUrdu}
              </span>
              <span className="text-emerald-100 text-[10px] sm:text-xs font-semibold tracking-wider font-sans uppercase">
                {MADARSA_INFO.nameEnglish}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-all duration-200 flex flex-col items-center leading-snug ${
                    isActive
                      ? 'bg-emerald-800 text-amber-300 font-semibold shadow-inner border border-amber-400/30'
                      : 'text-emerald-100 hover:text-amber-200 hover:bg-emerald-800/50'
                  }`}
                >
                  <span className="text-[11px] font-sans">{link.labelEnglish}</span>
                </a>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${MADARSA_INFO.phoneClean}`}
              className="px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-amber-300 border border-amber-400/30 text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all hover:scale-105"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>7737704023</span>
            </a>

            <a
              href={`${MADARSA_INFO.whatsappUrl}?text=${encodeURIComponent('السلام عليكم، مجھے مدرسہ کے بارے میں معلومات چاہیے۔')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all hover:scale-105"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-emerald-800/80 text-amber-300 hover:bg-emerald-800 focus:outline-none border border-emerald-700"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-emerald-950 text-white border-b border-emerald-800 px-4 py-4 space-y-3 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 mb-3">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`p-2.5 rounded-lg text-xs font-medium flex flex-col justify-center items-start border ${
                  activeSection === link.id
                    ? 'bg-emerald-800 border-amber-400/50 text-amber-300 font-semibold'
                    : 'bg-emerald-900/40 border-emerald-800 text-emerald-100 hover:bg-emerald-800/60'
                }`}
              >
                <span className="font-urdu text-sm">{link.labelUrdu}</span>
                <span className="text-[10px] text-emerald-300 font-sans">{link.labelEnglish}</span>
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-emerald-800/80 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmissionModal();
              }}
              className="w-full py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold text-xs shadow-md transition-colors text-center"
            >
              داخلے کے لیے رابطہ کریں (Enrollment)
            </button>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${MADARSA_INFO.phoneClean}`}
                className="py-2.5 rounded-lg bg-emerald-800 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-amber-400/30"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={`${MADARSA_INFO.whatsappUrl}?text=${encodeURIComponent('السلام عليكم، مجھے مدرسہ کے بارے میں معلومات چاہیے۔')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
