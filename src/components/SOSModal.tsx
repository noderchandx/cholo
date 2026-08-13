import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AlertTriangle, PhoneCall, ShieldAlert, MapPin, Send, CheckCircle2, X } from 'lucide-react';

export const SOSModal: React.FC = () => {
  const { isSOSModalOpen, setIsSOSModalOpen, triggerSOSAlert, currentUser } = useApp();
  const [locationNote, setLocationNote] = useState('পীরগঞ্জ ৩নং রামপুর ইউনিয়ন, সোনাকান্দা ব্রিজ সংলগ্ন বাজার মোড়');
  const [sentAlert, setSentAlert] = useState(false);

  if (!isSOSModalOpen) return null;

  const handleSendSOS = () => {
    triggerSOSAlert(locationNote);
    setSentAlert(true);
    setTimeout(() => {
      setSentAlert(false);
      setIsSOSModalOpen(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border-2 border-rose-500 p-6 relative overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Close button */}
        <button 
          onClick={() => setIsSOSModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 space-x-reverse mb-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shadow-lg shadow-rose-300 animate-bounce">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-rose-700">জরুরি সাহায্য ও SOS এলার্ট</h2>
            <p className="text-xs text-slate-500">বাংলাদেশ জাতীয় জরুরি সেবা ও গ্রামীন রাইড কন্ট্রোল রুম</p>
          </div>
        </div>

        {sentAlert ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center my-4 space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
            <h3 className="text-lg font-bold text-emerald-900">জরুরি সংকেত পাঠানো হয়েছে!</h3>
            <p className="text-xs text-emerald-700">
              আপনার অবস্থান স্থানীয় অ্যাডমিন, ইউনিয়ন স্ট্যান্ড কমিটি এবং নিকটস্থ চালকদের ফোনে পৌঁছে গেছে।
            </p>
          </div>
        ) : (
          <>
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 mb-4">
              <label className="text-xs font-bold text-rose-900 block mb-1 flex items-center space-x-1 space-x-reverse">
                <MapPin className="w-4 h-4 text-rose-600" />
                <span>আপনার বর্তমান অবস্থান ও বিবরণ:</span>
              </label>
              <textarea 
                value={locationNote}
                onChange={(e) => setLocationNote(e.target.value)}
                className="w-full text-xs p-2.5 bg-white border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none text-slate-800"
                rows={2}
              />
              <p className="text-[11px] text-rose-700 mt-1">
                বিজ্ঞপ্তি পাঠানো হবে: <strong>সুপার অ্যাডমিন</strong>, <strong>ইউনিয়ন পরিষদ চেয়ারম্যান</strong> এবং <strong>১০ কিমি ব্যাসার্ধের সকল চালক</strong>
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <button 
                onClick={handleSendSOS}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm py-3.5 px-4 rounded-2xl shadow-xl shadow-rose-300 flex items-center justify-center space-x-2 space-x-reverse transition"
              >
                <Send className="w-5 h-5" />
                <span>অ্যাডমিন ও চালকদের কাছে তাৎক্ষণিক SOS সাইরেন দিন</span>
              </button>

              <a 
                href="tel:999"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm py-3.5 px-4 rounded-2xl flex items-center justify-center space-x-2 space-x-reverse shadow-md transition"
              >
                <PhoneCall className="w-5 h-5 text-emerald-400" />
                <span>জাতীয় জরুরি সেবা ৯৯৯ এ সরাসরি কল দিন (National Emergency 999)</span>
              </a>
            </div>

            <div className="border-t border-slate-100 pt-3 text-center text-xs text-slate-500">
              <p>অ্যাকাউন্টধারী: <strong className="text-slate-800">{currentUser?.name || 'অজ্ঞাত'}</strong> ({currentUser?.phone})</p>
            </div>
          </>
        )}

      </div>
    </div>
  );
};
