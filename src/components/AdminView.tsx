import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, CheckCircle2, XCircle, FileText, Eye, UserCheck, 
  MapPin, DollarSign, AlertTriangle, Users, Bike, RefreshCw, ZoomIn, Search
} from 'lucide-react';
import { User, FareRule } from '../types';

export const AdminView: React.FC = () => {
  const { 
    users, 
    verifyUserStatus, 
    rides, 
    complaints, 
    fares, 
    updateFareRule,
    unions
  } = useApp();

  const [adminTab, setAdminTab] = useState<'verifications' | 'users' | 'fares' | 'complaints'>('verifications');
  const [selectedUserDoc, setSelectedUserDoc] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Pending users queue
  const pendingUsers = users.filter(u => u.status === 'pending');

  // Filtered user list
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.phone.includes(searchTerm) ||
    u.nidNumber.includes(searchTerm)
  );

  // New fare rule form state
  const [fromStand, setFromStand] = useState(unions[0]?.stands[0] || 'সোনাকান্দা বাজার মোড়');
  const [toStand, setToStand] = useState(unions[0]?.stands[1] || 'ডিগ্রি কলেজ স্ট্যান্ড');
  const [singleFare, setSingleFare] = useState(20);
  const [reserveFare, setReserveFare] = useState(80);
  const [distKm, setDistKm] = useState(3.0);

  const handleAddOrUpdateFare = (e: React.FormEvent) => {
    e.preventDefault();
    updateFareRule({
      id: `f-${Date.now()}`,
      fromUnion: unions[0]?.name || '',
      fromStand,
      toUnion: unions[0]?.name || '',
      toStand,
      baseFareSingle: Number(singleFare),
      baseFareReserve: Number(reserveFare),
      distanceKm: Number(distKm)
    });
    alert('নতুন ভাড়া তালিকা আপডেট করা হয়েছে!');
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Top Admin Header */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <ShieldCheck className="w-7 h-7 text-rose-500" />
            <h1 className="text-2xl font-black">সুপার অ্যাডমিন সিকিউর প্যানেল</h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            ইউজার ভেরিফিকেশন, NID যাচাইকরণ, রুট ভাড়া ও সার্বিক নিরাপত্তা পরিচালনা
          </p>
        </div>

        {/* Quick Quick Verification Stats */}
        <div className="flex items-center space-x-3 space-x-reverse bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block font-bold">অপেক্ষমাণ ভেরিফিকেশন</span>
            <span className="text-lg font-black text-amber-400">{pendingUsers.length} জন</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            {pendingUsers.length}
          </div>
        </div>
      </div>

      {/* Admin Tab Switcher */}
      <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto space-x-1 space-x-reverse">
        <button 
          onClick={() => setAdminTab('verifications')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 space-x-reverse ${adminTab === 'verifications' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <UserCheck className="w-4 h-4" />
          <span>NID ভেরিফিকেশন অপেক্ষমাণ ({pendingUsers.length})</span>
        </button>

        <button 
          onClick={() => setAdminTab('users')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 space-x-reverse ${adminTab === 'users' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <Users className="w-4 h-4" />
          <span>সকল ইউজার ডিরেক্টরি ({users.length})</span>
        </button>

        <button 
          onClick={() => setAdminTab('fares')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 space-x-reverse ${adminTab === 'fares' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <DollarSign className="w-4 h-4" />
          <span>স্ট্যান্ড ভাড়া কন্ট্রোল</span>
        </button>

        <button 
          onClick={() => setAdminTab('complaints')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 space-x-reverse ${adminTab === 'complaints' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>অভিযোগ ও নিরাপত্তা ({complaints.length})</span>
        </button>
      </div>

      {/* Tab 1: Verification Desk (NID + Photo Review) */}
      {adminTab === 'verifications' && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">
              অপেক্ষমাণ রেজিস্ট্রেশন আবেদনসমূহ ({pendingUsers.length})
            </h2>
            <span className="text-xs text-slate-500">এনআইডি ও ছবি পরীক্ষা করে অনুমোদন দিন</span>
          </div>

          {pendingUsers.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h3 className="font-bold text-slate-800 text-sm">সব আবেদন অনুমোদিত!</h3>
              <p className="text-xs text-slate-500">বর্তমানে কোনো অপেক্ষমাণ ভেরিফিকেশন আবেদন নেই।</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingUsers.map(u => (
                <div key={u.id} className="bg-slate-50 p-5 rounded-2xl border border-amber-200 space-y-3">
                  
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <img 
                        src={u.photoUrl} 
                        alt="User Selfie" 
                        className="w-12 h-12 rounded-full object-cover border-2 border-amber-500"
                      />
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-sm">{u.name}</h3>
                        <p className="text-xs text-slate-600">মোবাইল: {u.phone}</p>
                        <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold uppercase mt-1 inline-block">
                          ক্যাটাগরি: {u.role === 'passenger' ? 'যাত্রী' : u.role === 'driver' ? 'চালক' : 'মালিক'}
                        </span>
                      </div>
                    </div>

                    <button 
                      onClick={() => setSelectedUserDoc(u)}
                      className="bg-white hover:bg-slate-100 text-slate-700 p-2 rounded-xl border border-slate-300 text-xs font-bold flex items-center space-x-1 space-x-reverse"
                    >
                      <ZoomIn className="w-4 h-4 text-emerald-600" />
                      <span>NID জুম দেখুন</span>
                    </button>
                  </div>

                  {/* NID number & photo thumbnails */}
                  <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400 font-bold">NID নম্বর:</span>
                      <span className="font-mono font-bold text-slate-800">{u.nidNumber}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div className="h-16 rounded-lg overflow-hidden border border-slate-300 bg-slate-200 relative">
                        <img src={u.nidFrontUrl} alt="NID Front" className="w-full h-full object-cover" />
                        <span className="absolute bottom-0 inset-x-0 bg-slate-900/70 text-white text-[9px] text-center">NID ফ্রন্ট</span>
                      </div>
                      <div className="h-16 rounded-lg overflow-hidden border border-slate-300 bg-slate-200 relative">
                        <img src={u.nidBackUrl} alt="NID Back" className="w-full h-full object-cover" />
                        <span className="absolute bottom-0 inset-x-0 bg-slate-900/70 text-white text-[9px] text-center">NID ব্যাক</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Approve / Reject Buttons */}
                  <div className="flex space-x-2 space-x-reverse pt-1">
                    <button 
                      onClick={() => verifyUserStatus(u.id, 'approved')}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 rounded-xl shadow-md transition flex items-center justify-center space-x-1 space-x-reverse"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>অনুমোদন দিন (Approve)</span>
                    </button>

                    <button 
                      onClick={() => verifyUserStatus(u.id, 'rejected')}
                      className="bg-slate-200 hover:bg-rose-100 text-slate-700 hover:text-rose-800 font-bold text-xs px-3 py-2.5 rounded-xl transition"
                    >
                      বাতিল
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>
      )}

      {/* Tab 2: User Directory Search */}
      {adminTab === 'users' && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">সকল সিস্টেম ইউজার তালিকা</h2>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="নাম, ফোন বা NID লিখে খুঁজুন..."
                className="text-xs pr-9 pl-3 py-2 border border-slate-300 rounded-xl w-64 focus:ring-2 focus:ring-rose-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-100 text-slate-600 uppercase text-[10px] font-bold">
                <tr>
                  <th className="p-3 text-right">ছবি ও নাম</th>
                  <th className="p-3">মোবাইল</th>
                  <th className="p-3">ক্যাটাগরি</th>
                  <th className="p-3">এনআইডি নম্বর</th>
                  <th className="p-3">ভেরিফিকেশন স্টেটাস</th>
                  <th className="p-3 text-center">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900 flex items-center space-x-2 space-x-reverse">
                      <img src={u.photoUrl} alt="" className="w-8 h-8 rounded-full object-cover border" />
                      <span>{u.name}</span>
                    </td>
                    <td className="p-3 font-mono">{u.phone}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100">
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3 font-mono">{u.nidNumber}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${u.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        {u.status === 'approved' ? 'যাচাইকৃত' : 'অপেক্ষমাণ'}
                      </span>
                    </td>
                    <td className="p-3 text-center space-x-1 space-x-reverse">
                      {u.status === 'pending' ? (
                        <button 
                          onClick={() => verifyUserStatus(u.id, 'approved')}
                          className="text-[10px] bg-emerald-600 text-white px-2 py-1 rounded font-bold hover:bg-emerald-700"
                        >
                          অনুমোদন
                        </button>
                      ) : (
                        <button 
                          onClick={() => verifyUserStatus(u.id, 'rejected')}
                          className="text-[10px] bg-rose-100 text-rose-700 px-2 py-1 rounded font-bold hover:bg-rose-200"
                        >
                          স্থগিত
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Fare Rule Matrix */}
      {adminTab === 'fares' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-4">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
              নতুন রুট স্ট্যান্ড ভাড়া নির্ধারণ
            </h3>

            <form onSubmit={handleAddOrUpdateFare} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">পিকআপ স্ট্যান্ড:</label>
                <input 
                  type="text" 
                  value={fromStand} 
                  onChange={(e) => setFromStand(e.target.value)} 
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">গন্তব্য স্ট্যান্ড:</label>
                <input 
                  type="text" 
                  value={toStand} 
                  onChange={(e) => setToStand(e.target.value)} 
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">একক ভাড়া (৳):</label>
                  <input 
                    type="number" 
                    value={singleFare} 
                    onChange={(e) => setSingleFare(Number(e.target.value))} 
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">রিজার্ভ (৳):</label>
                  <input 
                    type="number" 
                    value={reserveFare} 
                    onChange={(e) => setReserveFare(Number(e.target.value))} 
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">দূরত্ব (কিমি):</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={distKm} 
                    onChange={(e) => setDistKm(Number(e.target.value))} 
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs py-3 rounded-xl shadow-md"
              >
                ভাড়া সংরক্ষণ করুন
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-3">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
              বর্তমান সক্রিয় রুট ভাড়া তালিকা
            </h3>

            <div className="space-y-2">
              {fares.map(f => (
                <div key={f.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900">{f.fromStand} ➔ {f.toStand}</h4>
                    <span className="text-[10px] text-slate-500 font-mono">দূরত্ব: {f.distanceKm} কিমি</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-emerald-700 block">একক: ৳{f.baseFareSingle}</span>
                    <span className="text-[10px] text-purple-700 block">রিজার্ভ: ৳{f.baseFareReserve}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Complaints & Emergency Monitoring */}
      {adminTab === 'complaints' && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-4">
          <h2 className="text-base font-bold text-slate-900 pb-2 border-b border-slate-100">
            যাত্রী ও চালকদের অভিযোগ তালিকা ({complaints.length})
          </h2>

          <div className="space-y-3">
            {complaints.map(c => (
              <div key={c.id} className="p-4 bg-rose-50/60 rounded-2xl border border-rose-200 text-xs space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-900">{c.title}</span>
                    <p className="text-slate-600 mt-0.5">অভিযোগকারী: {c.userName} ({c.userRole})</p>
                  </div>
                  <span className="px-2 py-0.5 bg-rose-200 text-rose-900 font-bold rounded text-[10px]">
                    তদন্তাধীন
                  </span>
                </div>
                <p className="p-2.5 bg-white rounded-xl border border-rose-100 text-slate-800 font-medium">
                  "{c.description}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Document Zoom Modal */}
      {selectedUserDoc && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-3xl p-6 shadow-2xl relative space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="font-extrabold text-slate-900 text-sm">
                NID ও ডকুমেন্টস যাচাই: {selectedUserDoc.name}
              </h3>
              <button onClick={() => setSelectedUserDoc(null)} className="p-1 rounded-full hover:bg-slate-100">
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold text-slate-600 block mb-1">NID সামনের অংশ:</span>
                <img src={selectedUserDoc.nidFrontUrl} alt="" className="w-full h-48 object-cover rounded-xl border border-slate-300" />
              </div>

              <div>
                <span className="text-xs font-bold text-slate-600 block mb-1">NID পেছনের অংশ:</span>
                <img src={selectedUserDoc.nidBackUrl} alt="" className="w-full h-48 object-cover rounded-xl border border-slate-300" />
              </div>
            </div>

            <div className="flex space-x-2 space-x-reverse pt-2">
              <button 
                onClick={() => { verifyUserStatus(selectedUserDoc.id, 'approved'); setSelectedUserDoc(null); }}
                className="flex-1 bg-emerald-600 text-white font-bold text-xs py-3 rounded-xl"
              >
                অনুমোদন দিন (Approve)
              </button>
              <button 
                onClick={() => { verifyUserStatus(selectedUserDoc.id, 'rejected'); setSelectedUserDoc(null); }}
                className="bg-rose-100 text-rose-800 font-bold text-xs px-4 py-3 rounded-xl"
              >
                প্রত্যাখ্যান করুন
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
