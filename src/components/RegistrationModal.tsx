import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, Camera, FileText, UserCheck, ShieldAlert, CheckCircle, 
  Phone, User as UserIcon, MapPin, Upload, Eye, Image as ImageIcon
} from 'lucide-react';
import { UserRole } from '../types';

export const RegistrationModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, registerUser, unions, users, setCurrentUser } = useApp();

  const [mode, setMode] = useState<'register' | 'login'>('register');

  // Form State
  const [role, setRole] = useState<UserRole>('passenger');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [unionId, setUnionId] = useState(unions[0]?.id || 'u1');
  const [village, setVillage] = useState(unions[0]?.villages[0] || 'কৃষ্ণপুর');
  const [nidNumber, setNidNumber] = useState('');
  
  // Extra Driver/Owner Fields
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState<'easybike' | 'autorickshaw'>('easybike');
  const [ownerAddress, setOwnerAddress] = useState('');
  
  // Image Upload States
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250');
  const [nidFrontUrl, setNidFrontUrl] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600');
  const [nidBackUrl, setNidBackUrl] = useState('https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=600');

  // Login Phone State
  const [loginPhone, setLoginPhone] = useState('');
  const [loginError, setLoginError] = useState('');

  if (!isAuthModalOpen) return null;

  const handleUnionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedUId = e.target.value;
    setUnionId(selectedUId);
    const selectedU = unions.find(u => u.id === selectedUId);
    if (selectedU && selectedU.villages.length > 0) {
      setVillage(selectedU.villages[0]);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !nidNumber.trim()) {
      alert('অনুগ্রহ করে নাম, ফোন নম্বর এবং এনআইডি নম্বর সঠিকভাবে পূরণ করুন।');
      return;
    }

    if (password && confirmPassword && password !== confirmPassword) {
      alert('পাসওয়ার্ড ও কনফার্ম পাসওয়ার্ড মিলছে না!');
      return;
    }

    if (!photoUrl || !nidFrontUrl || !nidBackUrl) {
      alert('নিজের ছবি এবং এনআইডি এর ফ্রন্ট ও ব্যাক ছবি আপলোড করা বাধ্যতামূলক!');
      return;
    }

    const created = registerUser({
      name,
      phone,
      role,
      unionId,
      village,
      photoUrl,
      nidNumber,
      nidFrontUrl,
      nidBackUrl
    });

    setIsAuthModalOpen(false);
    alert(`রেজিস্ট্রেশন সফল হয়েছে! ${created.name} আপনার অ্যাকাউন্টটি যাচাইকরণের জন্য অপেক্ষমাণ (Pending Verification)। অ্যাডমিন এটি অনুমোদন করবেন।`);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = users.find(u => u.phone.trim() === loginPhone.trim());
    if (found) {
      setCurrentUser(found);
      setIsAuthModalOpen(false);
      setLoginError('');
    } else {
      setLoginError('এই ফোন নম্বরে কোনো রেজিস্ট্রেশন পাওয়া যায়নি। নিচে রেজিস্টার করুন।');
    }
  };

  // Helper file upload simulator for images
  const handleImageUpload = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setter(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 p-5 sm:p-8 relative my-8">
        
        {/* Close Modal */}
        <button 
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-200 pb-4 mb-6">
          <button 
            onClick={() => setMode('register')}
            className={`flex-1 text-center font-bold text-sm sm:text-base pb-2 border-b-2 transition ${mode === 'register' ? 'border-emerald-600 text-emerald-700 font-extrabold' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            📝 নতুন অ্যাকাউন্ট রেজিস্ট্রেশন
          </button>
          <button 
            onClick={() => setMode('login')}
            className={`flex-1 text-center font-bold text-sm sm:text-base pb-2 border-b-2 transition ${mode === 'login' ? 'border-emerald-600 text-emerald-700 font-extrabold' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            🔑 বিদ্যমান অ্যাকাউন্টে প্রবেশ
          </button>
        </div>

        {mode === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-5 py-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2 flex items-center space-x-1 space-x-reverse">
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>আপনার রেজিস্টারকৃত মোবাইল নম্বর:</span>
              </label>
              <input 
                type="text" 
                value={loginPhone}
                onChange={(e) => setLoginPhone(e.target.value)}
                placeholder="যেমন: 01711223344"
                className="w-full text-sm p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                required
              />
            </div>

            {loginError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs">
                {loginError}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3.5 rounded-xl shadow-md transition"
            >
              লগইন করুন
            </button>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600">
              <p className="font-bold text-slate-800 mb-1">পরীক্ষামূলক যেকোনো ডেমো নম্বর দিয়েও ট্রাই করতে পারেন:</p>
              <ul className="list-disc list-inside space-y-0.5">
                <li>যাত্রী রফিকুল: <code className="font-mono bg-white px-1 border">01711223344</code></li>
                <li>চালক কুদ্দুস: <code className="font-mono bg-white px-1 border">01912345678</code></li>
                <li>মালিক জহির: <code className="font-mono bg-white px-1 border">01799887766</code></li>
                <li>অ্যাডমিন: <code className="font-mono bg-white px-1 border">01700000000</code></li>
              </ul>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-5">
            
            {/* Step 1: User Category Role */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2">১. আপনার ইউজার ক্যাটাগরি সিলেক্ট করুন:</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('passenger')}
                  className={`p-3 rounded-2xl border text-center font-bold text-xs flex flex-col items-center space-y-1 transition ${role === 'passenger' ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600'}`}
                >
                  <span className="text-lg">👤</span>
                  <span>যাত্রী (Passenger)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('driver')}
                  className={`p-3 rounded-2xl border text-center font-bold text-xs flex flex-col items-center space-y-1 transition ${role === 'driver' ? 'bg-amber-50 border-amber-500 text-amber-800 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600'}`}
                >
                  <span className="text-lg">🛺</span>
                  <span>চালক (Driver)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('owner')}
                  className={`p-3 rounded-2xl border text-center font-bold text-xs flex flex-col items-center space-y-1 transition ${role === 'owner' ? 'bg-purple-50 border-purple-500 text-purple-800 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600'}`}
                >
                  <span className="text-lg">🏢</span>
                  <span>মালিক (Owner)</span>
                </button>
              </div>
            </div>

            {/* Step 2: Personal Info & Passwords */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">পূর্ণ নাম:</label>
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: মো: আবুল হোসেন"
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">মোবাইল নম্বর:</label>
                <input 
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="যেমন: 01700000000"
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">পাসওয়ার্ড (Password):</label>
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="নূন্যতম ৬ ডিজিটের পাসওয়ার্ড"
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">কনফার্ম পাসওয়ার্ড:</label>
                <input 
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="পুনরায় পাসওয়ার্ড লিখুন"
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Extra fields for Driver */}
            {role === 'driver' && (
              <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-amber-900 block mb-1">যানবাহনের ধরন:</label>
                  <select
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value as any)}
                    className="w-full text-xs p-2.5 border border-amber-300 rounded-xl bg-white"
                  >
                    <option value="easybike">ইজিবাইক (Easybike)</option>
                    <option value="autorickshaw">অটোরিকশা (Auto-Rickshaw)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-amber-900 block mb-1">গাড়ির রেজিস্টার্ড নম্বর/প্লেট:</label>
                  <input 
                    type="text"
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                    placeholder="যেমন: পীরগঞ্জ-ইজিবাইক-১২"
                    className="w-full text-xs p-2.5 border border-amber-300 rounded-xl bg-white"
                    required
                  />
                </div>
              </div>
            )}

            {/* Extra fields for Owner */}
            {role === 'owner' && (
              <div className="bg-purple-50 p-3 rounded-2xl border border-purple-200 space-y-3">
                <div>
                  <label className="text-xs font-bold text-purple-900 block mb-1">মালিকের স্থায়ী ঠিকানা / আফিস ঠিকানা:</label>
                  <input 
                    type="text"
                    value={ownerAddress}
                    onChange={(e) => setOwnerAddress(e.target.value)}
                    placeholder="যেমন: রামপুর বাজার মোড়, পীরগঞ্জ"
                    className="w-full text-xs p-2.5 border border-purple-300 rounded-xl bg-white"
                    required
                  />
                </div>
              </div>
            )}

            {/* Step 3: Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">ইউনিয়ন:</label>
                <select 
                  value={unionId}
                  onChange={handleUnionChange}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  {unions.map(u => (
                    <option key={u.id} value={u.id}>{u.name} ({u.upazila})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">গ্রাম / পাড়া:</label>
                <select
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  {unions.find(u => u.id === unionId)?.villages.map(v => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 4: Verification Documents (Photo + NID Front & Back) */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h3 className="text-xs font-bold text-slate-900 flex items-center space-x-1.5 space-x-reverse">
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>জাতীয় পরিচয়পত্র (NID) ও ছবি ভেরিফিকেশন:</span>
              </h3>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">জাতীয় পরিচয়পত্র (NID) নম্বর:</label>
                <input 
                  type="text"
                  value={nidNumber}
                  onChange={(e) => setNidNumber(e.target.value)}
                  placeholder="১০ বা ১৭ ডিজিটের এনআইডি নম্বর"
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono"
                  required
                />
              </div>

              {/* Photo Upload Previews */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Profile Photo */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-2.5 text-center">
                  <span className="text-[11px] font-bold text-slate-700 block mb-1">নিজের ছবি (Passport Size)</span>
                  <div className="relative w-20 h-20 mx-auto mb-2 rounded-full overflow-hidden border-2 border-emerald-500 bg-slate-200">
                    <img src={photoUrl} alt="Passport" className="w-full h-full object-cover" />
                  </div>
                  <label className="cursor-pointer bg-white border border-slate-300 text-slate-700 text-[10px] font-bold px-2 py-1 rounded-lg block hover:bg-slate-100">
                    <Camera className="w-3 h-3 inline ml-1" />
                    ছবি আপলোড
                    <input type="file" accept="image/*" onChange={handleImageUpload(setPhotoUrl)} className="hidden" />
                  </label>
                </div>

                {/* NID Front Photo */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-2.5 text-center">
                  <span className="text-[11px] font-bold text-slate-700 block mb-1">NID সামনের অংশ</span>
                  <div className="relative w-full h-20 mb-2 rounded-lg overflow-hidden border border-slate-300 bg-slate-200">
                    <img src={nidFrontUrl} alt="NID Front" className="w-full h-full object-cover" />
                  </div>
                  <label className="cursor-pointer bg-white border border-slate-300 text-slate-700 text-[10px] font-bold px-2 py-1 rounded-lg block hover:bg-slate-100">
                    <Upload className="w-3 h-3 inline ml-1" />
                    NID ফ্রন্ট ছবি
                    <input type="file" accept="image/*" onChange={handleImageUpload(setNidFrontUrl)} className="hidden" />
                  </label>
                </div>

                {/* NID Back Photo */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-2.5 text-center">
                  <span className="text-[11px] font-bold text-slate-700 block mb-1">NID পেছনের অংশ</span>
                  <div className="relative w-full h-20 mb-2 rounded-lg overflow-hidden border border-slate-300 bg-slate-200">
                    <img src={nidBackUrl} alt="NID Back" className="w-full h-full object-cover" />
                  </div>
                  <label className="cursor-pointer bg-white border border-slate-300 text-slate-700 text-[10px] font-bold px-2 py-1 rounded-lg block hover:bg-slate-100">
                    <Upload className="w-3 h-3 inline ml-1" />
                    NID ব্যাক ছবি
                    <input type="file" accept="image/*" onChange={handleImageUpload(setNidBackUrl)} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 flex items-start space-x-2 space-x-reverse">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>ভেরিফিকেশন নীতিমালা:</strong> আপনার দেওয়া সমস্ত এনআইডি ও ছবি অ্যাডমিন যাচাই করবেন। মিথ্যা বা অস্পষ্ট ছবি দিলে অ্যাকাউন্ট প্রত্যাখ্যাত হতে পারে।
                </span>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-lg shadow-emerald-200 transition"
            >
              রেজিস্ট্রেশন জমা দিন (Pending Verification)
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
