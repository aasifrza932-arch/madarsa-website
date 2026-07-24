import React, { useState } from 'react';
import { X, Send, GraduationCap, Phone, CheckCircle2 } from 'lucide-react';
import { MADARSA_INFO } from '../data/content';

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdmissionModal: React.FC<AdmissionModalProps> = ({ isOpen, onClose }) => {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('Quran Nazra');
  const [needHostel, setNeedHostel] = useState('no');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !phone) return;

    const msg = `السلام علیکم!%0A*داخلہ درخواست (Admission Inquiry)*%0A*طالب علم کا نام:* ${encodeURIComponent(studentName)}%0A*والد کا نام:* ${encodeURIComponent(parentName || 'N/A')}%0A*عمر:* ${encodeURIComponent(age || 'N/A')}%0A*فون نمبر:* ${encodeURIComponent(phone)}%0A*کورس:* ${encodeURIComponent(course)}%0A*ہاسٹل کی ضرورت:* ${encodeURIComponent(needHostel === 'yes' ? 'جی ہاں (Yes)' : 'نہیں (No)')}%0A*تفصیل:* ${encodeURIComponent(notes || 'کوئی اضافی نوٹ نہیں')}`;

    window.open(`${MADARSA_INFO.whatsappUrl}?text=${msg}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-emerald-100 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center font-bold text-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-2xl mx-auto font-bold">
            🎓
          </div>
          <h3 className="text-2xl font-bold text-emerald-950 font-urdu">
            داخلے کی درخواست (Admission Form)
          </h3>
          <p className="text-xs text-slate-500 font-sans">
            Madarsa Razwiya Teghiya Ikramul Uloom • Sector 8 Noida
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                طالب علم کا نام (Student Name) *
              </label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Mohammad Ali"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                والد کا نام (Father's Name)
              </label>
              <input
                type="text"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="e.g. Aslam Khan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                فون نمبر (Phone / WhatsApp) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 7737704023"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                عمر (Student Age)
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="e.g. 8 years"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              کورس منتخب کریں (Select Course)
            </label>
            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-sm bg-white"
            >
              <option value="Quran Nazra (قرآن ناظرہ)">Quran Nazra (قرآن ناظرہ)</option>
              <option value="Quran Hifz (قرآن حفظ)">Quran Hifz (قرآن حفظ)</option>
              <option value="Urdu Reading & Writing (اردو تعلیم)">Urdu Reading & Writing (اردو تعلیم)</option>
              <option value="Namaz & Basic Masail (نماز و مسائل)">Namaz & Basic Masail (نماز و مسائل)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              کیا ہاسٹل میں رہنے کی ضرورت ہے؟ (Need Hostel?)
            </label>
            <div className="flex items-center gap-4 text-sm font-semibold text-slate-800">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="hostel"
                  value="no"
                  checked={needHostel === 'no'}
                  onChange={() => setNeedHostel('no')}
                  className="accent-emerald-700"
                />
                <span>نہیں (Local Student)</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="hostel"
                  value="yes"
                  checked={needHostel === 'yes'}
                  onChange={() => setNeedHostel('yes')}
                  className="accent-emerald-700"
                />
                <span>جی ہاں (Hostel Student)</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              اضافی معلومات (Notes / Comments)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="کوئی اور معلومات..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-sm"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-300 font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4 text-amber-400" />
            <span>داخلہ فارم WhatsApp پر بھیجیں</span>
          </button>
        </form>

      </div>
    </div>
  );
};
