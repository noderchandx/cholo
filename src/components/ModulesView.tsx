import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Navigation, Bell, AlertTriangle, Wallet, QrCode, Share2, 
  MapPin, Smartphone, CheckCircle2, ShieldCheck, ArrowRight, Zap, RefreshCw
} from 'lucide-react';

export const ModulesView: React.FC = () => {
  const { currentUser, topupWallet, triggerSOSAlert, unions } = useApp();

  const [topupAmount, setTopupAmount] = useState(500);
  const [selectedGateway, setSelectedGateway] = useState<'bkash' | 'nagad' | 'rocket'>('bkash');
  const [isTopupSuccess, setIsTopupSuccess] = useState(false);

  const [testPushTitle, setTestPushTitle] = useState('আপনার ইজিবাইক ট্রিপ সম্পন্ন হয়েছে');
  const [testPushSent, setTestPushSent] = useState(false);

  const handleTopup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    topupWallet(currentUser.id, Number(topupAmount), selectedGateway);
    setIsTopupSuccess(true);
    setTimeout(() => setIsTopupSuccess(false), 3000);
  };

  const handlePushTest = () => {
    setTestPushSent(true);
    setTimeout(() => setTestPushSent(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl">
        <span className="bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 text-xs font-bold px-3 py-1 rounded-full uppercase">
          পরবর্তী বর্ধিত ফিচারসমূহ (Future Expansion Modules)
        </span>
        <h1 className="text-2xl font-black mt-2">লাইভ ফিচার প্লেসহোল্ডার ও ওয়ালেট রিচার্জ</h1>
        <p className="text-slate-300 text-xs mt-1">
          অনলাইন পেমেন্ট (bKash/Nagad), পুশ নোটিফিকেশন সিস্টেম, জিপিএস ট্র্যাকিং ও মাল্টি-ইউনিয়ন কনফিগারেশন
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Module 1: Wallet & Online Payment */}
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-200 space-y-4">
          <div className="flex items-center space-x-2 space-x-reverse border-b border-slate-100 pb-3">
            <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">অনলাইন ওয়ালেট ও পেমেন্ট</h3>
              <p className="text-[10px] text-slate-400">bKash, Nagad, Rocket রিচার্জ</p>
            </div>
          </div>

          <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 text-xs flex justify-between items-center">
            <span className="text-emerald-900 font-bold">বর্তমান ওয়ালেট ব্যালেন্স:</span>
            <span className="text-lg font-black text-emerald-700">৳{currentUser?.walletBalance || 0}</span>
          </div>

          {isTopupSuccess && (
            <div className="p-3 bg-emerald-100 text-emerald-900 text-xs rounded-xl font-bold text-center animate-bounce">
              ✓ ৳{topupAmount} সফলভাবে রিচার্জ হয়েছে!
            </div>
          )}

          <form onSubmit={handleTopup} className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">পেমেন্ট গেটওয়ে নির্বাচন:</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedGateway('bkash')}
                  className={`py-2 text-xs font-bold rounded-xl border ${selectedGateway === 'bkash' ? 'bg-pink-600 text-white border-pink-600' : 'bg-slate-50 text-slate-700'}`}
                >
                  bKash
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedGateway('nagad')}
                  className={`py-2 text-xs font-bold rounded-xl border ${selectedGateway === 'nagad' ? 'bg-orange-600 text-white border-orange-600' : 'bg-slate-50 text-slate-700'}`}
                >
                  Nagad
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedGateway('rocket')}
                  className={`py-2 text-xs font-bold rounded-xl border ${selectedGateway === 'rocket' ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-700'}`}
                >
                  Rocket
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">টাকার পরিমাণ (৳):</label>
              <input 
                type="number" 
                value={topupAmount}
                onChange={(e) => setTopupAmount(Number(e.target.value))}
                className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-3 rounded-xl shadow-md"
            >
              ইনস্ট্যান্ট ওয়ালেট রিচার্জ করুন
            </button>
          </form>
        </div>

        {/* Module 2: Push Notification Tester */}
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-200 space-y-4">
          <div className="flex items-center space-x-2 space-x-reverse border-b border-slate-100 pb-3">
            <div className="p-2.5 bg-amber-100 text-amber-800 rounded-2xl">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">পুশ নোটিফিকেশন সেন্টার</h3>
              <p className="text-[10px] text-slate-400">Firebase FCM / Browser Alert</p>
            </div>
          </div>

          <p className="text-xs text-slate-600">
            চালক রাইড একসেপ্ট করলে, গন্তব্যে পৌঁছালে কিংবা জরুরি অ্যালার্টের সময় অটোমেটিক সাউন্ড সহ পুশ নোটিফিকেশন যাবে।
          </p>

          {testPushSent && (
            <div className="p-3 bg-amber-50 border border-amber-300 text-amber-900 rounded-xl text-xs font-bold flex items-center space-x-2 space-x-reverse animate-pulse">
              <Bell className="w-4 h-4 text-amber-600" />
              <span>🔔 পুশ নোটিফিকেশন টেস্ট সফল! (Sound Playing)</span>
            </div>
          )}

          <div className="space-y-2">
            <input 
              type="text" 
              value={testPushTitle}
              onChange={(e) => setTestPushTitle(e.target.value)}
              className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
            />
            <button 
              onClick={handlePushTest}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-extrabold text-xs py-3 rounded-xl shadow-md transition"
            >
              টেস্ট পুশ নোটিফিকেশন ট্রিগার করুন
            </button>
          </div>
        </div>

        {/* Module 3: Multi-Village & Union Configurator */}
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-200 space-y-4">
          <div className="flex items-center space-x-2 space-x-reverse border-b border-slate-100 pb-3">
            <div className="p-2.5 bg-purple-100 text-purple-800 rounded-2xl">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">মাল্টি-ইউনিয়ন ও গ্রাম সমূহের তালিকা</h3>
              <p className="text-[10px] text-slate-400">বাংলাদেশ উপজেলাভিত্তিক ম্যাপ</p>
            </div>
          </div>

          <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
            {unions.map(u => (
              <div key={u.id} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                <span className="font-bold text-slate-900">{u.name} ({u.upazila})</span>
                <p className="text-[10px] text-slate-500 mt-0.5">গ্রাম: {u.villages.join(', ')}</p>
                <p className="text-[10px] text-purple-700 font-bold mt-0.5">স্ট্যান্ড: {u.stands.join(', ')}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
