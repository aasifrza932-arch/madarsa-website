import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Send, Navigation, Clock, CheckCircle2 } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: 'General Enquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const whatsappText = `السلام عليكم!%0A*نام:* ${encodeURIComponent(formData.name)}%0A*فون:* ${encodeURIComponent(formData.phone)}%0A*موضوع:* ${encodeURIComponent(formData.subject)}%0A*پیغام:* ${encodeURIComponent(formData.message || 'کوئی پیغام نہیں')}`;
    window.open(`${MADARSA_INFO.whatsappUrl}?text=${whatsappText}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            CONTACT US
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-urdu leading-tight">
            رابطہ کریں
          </h2>
          <p className="text-slate-600 text-sm font-sans">
            Get in touch with Madarsa Razwiya Teghiya Ikramul Uloom in Noida
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Contact Details & Info */}
          <div className="lg:col-span-5 space-y-6 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200">
            
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-emerald-950 font-urdu">
                {MADARSA_INFO.nameUrdu}
              </h3>
              <p className="text-xs font-bold text-amber-600 uppercase tracking-wider font-sans">
                {MADARSA_INFO.nameEnglish}
              </p>
            </div>

            {/* Address List */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm font-bold text-slate-800 block">Location Address</strong>
                  <p className="text-sm text-slate-600">{MADARSA_INFO.locationEnglish}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm font-bold text-slate-800 block">Phone Contact</strong>
                  <a href={`tel:${MADARSA_INFO.phoneClean}`} className="text-base font-bold text-emerald-700 hover:underline">
                    {MADARSA_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm font-bold text-slate-800 block">Class Timings</strong>
                  <p className="text-xs text-slate-600">Morning: {MADARSA_INFO.morningTime}</p>
                  <p className="text-xs text-slate-600">Afternoon: {MADARSA_INFO.afternoonTime}</p>
                </div>
              </div>
            </div>

            {/* Contact Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200">
              <a
                href={`tel:${MADARSA_INFO.phoneClean}`}
                className="py-3 rounded-xl bg-emerald-900 text-amber-300 font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-800 transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>📞 Call Now</span>
              </a>

              <a
                href={`${MADARSA_INFO.whatsappUrl}?text=${encodeURIComponent('السلام عليكم، مجھے رابطہ کرنا ہے۔')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 rounded-xl bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>💬 WhatsApp</span>
              </a>
            </div>

            {/* Google Maps Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-900 to-emerald-950 text-white space-y-3 border border-amber-400/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center text-xl shrink-0 font-bold">
                  📍
                </div>
                <div>
                  <h4 className="text-lg font-bold text-amber-300 font-urdu">Sector 8, Noida</h4>
                  <p className="text-xs text-emerald-200">Near C-96, Noida, Uttar Pradesh</p>
                </div>
              </div>

              <a
                href={MADARSA_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Google Maps پر دیکھیں (Open Maps)</span>
              </a>
            </div>

          </div>

          {/* Quick Message / Enquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-2xl font-bold text-emerald-950 font-urdu">
                پیغام بھیجیں (Send Message)
              </h3>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                Fill this form to send a direct message on WhatsApp to Madarsa administration.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-xl font-bold font-urdu">جزاک اللہ! پیغام بھیج دیا گیا</h4>
                <p className="text-xs font-sans text-emerald-800">
                  Your message has been redirected to WhatsApp. Our team will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-xl bg-emerald-800 text-amber-300 font-bold text-xs"
                >
                  ایک اور پیغام بھیجیں (Send Another)
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      آپ کا نام (Your Name) *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Mohd. Farhan"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      فون نمبر (Phone Number) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    موضوع (Inquiry Type)
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-white"
                  >
                    <option value="Admission Enquiry">Admission Enquiry (داخلہ)</option>
                    <option value="Hostel Facility">Hostel & Food Facility (ہاسٹل)</option>
                    <option value="Quran Khwani Request">Quran Khwani Request (قرآن خوانی)</option>
                    <option value="Donation & Support">Donation / Support (تعاون)</option>
                    <option value="General Question">General Question (عام معلومات)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    پیغام (Your Message)
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="تفصیلات یا سوال یہاں لکھیں..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-300 font-bold text-sm sm:text-base shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>پیغام بھیجیں (Send Message via WhatsApp)</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
