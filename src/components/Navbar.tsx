import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bike, AlertTriangle, ShieldCheck, Clock, User, LogIn, Bell, 
  Wallet, Settings, Smartphone, FileText, ChevronDown, RefreshCw,
  Download, X, CheckCircle2, Share
} from 'lucide-react';
import { UserRole } from '../types';

export const Navbar: React.FC = () => {
  const { 
    currentUser, 
    activeTab, 
    setActiveTab, 
    setIsSOSModalOpen, 
    setIsAuthModalOpen,
    switchRoleQuickly,
    notifications,
    resetAllData
  } = useApp();

  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  // PWA Install Prompt state
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    } else {
      setShowInstallModal(true);
    }
  };

  const unreadNotifs = notifications.filter(n => !n.read && (currentUser ? n.userId === currentUser.id || n.userId === 'u-admin-1' : false));

  const roleLabels: Record<UserRole, { label: string; color: string }> = {
    passenger: { label: 'যাত্রী', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    driver: { label: 'চালক', color: 'bg-amber-100 text-amber-800 border-amber-300' },
    owner: { label: 'মালিক', color: 'bg-purple-100 text-purple-800 border-purple-300' },
    admin: { label: 'সুপার অ্যাডমিন', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-sm">
      {/* Top Banner for Pending Verification */}
      {currentUser && currentUser.status === 'pending' && currentUser.role !== 'admin' && (
        <div className="bg-amber-500 text-slate-900 text-xs sm:text-sm px-4 py-2 font-medium flex items-center justify-between shadow-inner">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Clock className="w-4 h-4 text-slate-900 shrink-0" />
            <span>
              <strong>যাচাইকরণ অপেক্ষমাণ:</strong> আপনার এনআইডি ও ছবি অ্যাডমিন অনুমোদনের অপেক্ষায় রয়েছে। অনুমোদিত হলেই সমস্ত সুবিধা পাবেন।
            </span>
          </div>
          <button 
            onClick={() => switchRoleQuickly('admin')}
            className="text-xs bg-slate-900 text-white px-2.5 py-1 rounded-md hover:bg-slate-800 transition font-sans underline"
          >
            অ্যাডমিন প্যানেলে টেস্ট অনুমোদন করুন →
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3 space-x-reverse cursor-pointer" onClick={() => setActiveTab('ride')}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-200">
              <Bike className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5 space-x-reverse">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">চলো</h1>
                <span className="bg-emerald-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                  PWA
                </span>
              </div>
              <p className="text-[11px] text-emerald-700 font-bold hidden sm:block">সহজ যাত্রা, নিরাপদ পথ — গ্রামভিত্তিক ইজিবাইক সেবা</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 space-x-reverse bg-slate-50 p-1 rounded-xl border border-slate-200">
            <button 
              onClick={() => setActiveTab('ride')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeTab === 'ride' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              🚗 রাইড বুকিং
            </button>

            {currentUser?.role === 'driver' && (
              <button 
                onClick={() => setActiveTab('driver')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeTab === 'driver' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                🛺 চালক ড্যাশবোর্ড
              </button>
            )}

            {currentUser?.role === 'owner' && (
              <button 
                onClick={() => setActiveTab('owner')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeTab === 'owner' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                🏢 মালিক প্যানেল
              </button>
            )}

            {currentUser?.role === 'admin' && (
              <button 
                onClick={() => setActiveTab('admin')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeTab === 'admin' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                🛡️ অ্যাডমিন কন্ট্রোল
              </button>
            )}

            <button 
              onClick={() => setActiveTab('modules')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeTab === 'modules' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              ⚡ ফিচার ও ওয়ালেট
            </button>

            <button 
              onClick={() => setActiveTab('tech-docs')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${activeTab === 'tech-docs' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              📱 APK ও স্কিমা
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 space-x-reverse">
            
            {/* PWA Install App Button */}
            {!isInstalled && (
              <button
                onClick={handleInstallApp}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-3 py-2 rounded-xl flex items-center space-x-1.5 space-x-reverse shadow-md transition border border-emerald-500 animate-pulse"
                title="চলো অ্যাপ হোমস্ক্রিনে যোগ করুন"
              >
                <Download className="w-4 h-4 text-emerald-200" />
                <span className="hidden sm:inline">📲 অ্যাপ ইনস্টল করুন</span>
                <span className="sm:hidden">ইনস্টল</span>
              </button>
            )}

            {/* SOS Emergency Button */}
            <button 
              onClick={() => setIsSOSModalOpen(true)}
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm px-3 sm:px-4 py-2 rounded-xl flex items-center space-x-1.5 space-x-reverse shadow-md shadow-rose-200 transition"
              title="জরুরি সাহায্য ও ৯৯৯ কল"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>SOS জরুরি</span>
            </button>

            {/* Notifications Popover Toggle */}
            <div className="relative">
              <button 
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 relative transition"
                title="বিজ্ঞপ্তি"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                    {unreadNotifs.length}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {isNotifOpen && (
                <div className="absolute left-0 sm:right-0 sm:left-auto mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 z-50">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                    <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-1.5 space-x-reverse">
                      <Bell className="w-4 h-4 text-emerald-600" />
                      <span>নোটিফিকেশন সেন্টার</span>
                    </h3>
                    <span className="text-xs text-slate-500">{notifications.length} টি বার্তা</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-2">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 text-center py-4">কোনো নোটিফিকেশন নেই</p>
                    ) : (
                      notifications.slice(0, 5).map(n => (
                        <div key={n.id} className={`p-2.5 rounded-xl border text-xs ${n.type === 'sos' ? 'bg-rose-50 border-rose-200 text-rose-900' : n.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-800'}`}>
                          <div className="font-semibold">{n.title}</div>
                          <p className="mt-0.5 text-[11px] opacity-90">{n.message}</p>
                          <span className="text-[9px] opacity-60 block mt-1">{new Date(n.createdAt).toLocaleTimeString('bn-BD')}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className="flex items-center space-x-2 space-x-reverse bg-slate-100 hover:bg-slate-200 p-1.5 sm:px-3 sm:py-2 rounded-xl border border-slate-200 transition"
              >
                <img 
                  src={currentUser?.photoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'} 
                  alt="Profile" 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-emerald-500"
                />
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-bold text-slate-900 truncate max-w-[120px]">
                    {currentUser?.name || 'অতিথি'}
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse justify-end">
                    <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded border ${roleLabels[currentUser?.role || 'passenger'].color}`}>
                      {roleLabels[currentUser?.role || 'passenger'].label}
                    </span>
                    {currentUser?.status === 'approved' ? (
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" title="যাচাইকৃত অ্যাকাউন্ট" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 text-amber-600" title="অপেক্ষমাণ অ্যাকাউন্ট" />
                    )}
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-500" />
              </button>

              {/* Role Quick Switch Menu */}
              {isRoleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
                  <div className="px-3 py-2 border-b border-slate-100 mb-2">
                    <p className="text-xs font-semibold text-slate-400">বর্তমান অ্যাকাউন্ট</p>
                    <p className="text-sm font-bold text-slate-900">{currentUser?.name}</p>
                    <p className="text-xs text-slate-500">ফোন: {currentUser?.phone}</p>
                    <div className="mt-1 flex items-center justify-between text-xs bg-emerald-50 text-emerald-800 p-2 rounded-lg font-mono">
                      <span>ওয়ালেট ব্যালেন্স:</span>
                      <span className="font-bold">{currentUser?.walletBalance || 0} ৳</span>
                    </div>
                  </div>

                  <p className="text-[11px] font-bold text-slate-400 px-3 py-1">দ্রুত রোল টেস্ট (১-ক্লিক সুইচ):</p>

                  <div className="space-y-1">
                    <button 
                      onClick={() => { switchRoleQuickly('passenger'); setIsRoleDropdownOpen(false); }}
                      className={`w-full text-right px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${currentUser?.role === 'passenger' ? 'bg-emerald-50 text-emerald-800' : 'hover:bg-slate-50 text-slate-700'}`}
                    >
                      <span>👤 যাত্রী হিসেবে টেস্ট (Passenger)</span>
                      <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 rounded">রফিকুল</span>
                    </button>

                    <button 
                      onClick={() => { switchRoleQuickly('driver'); setIsRoleDropdownOpen(false); }}
                      className={`w-full text-right px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${currentUser?.role === 'driver' ? 'bg-amber-50 text-amber-800' : 'hover:bg-slate-50 text-slate-700'}`}
                    >
                      <span>🛺 ইজিবাইক চালক (Driver)</span>
                      <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 rounded">কুদ্দুস</span>
                    </button>

                    <button 
                      onClick={() => { switchRoleQuickly('owner'); setIsRoleDropdownOpen(false); }}
                      className={`w-full text-right px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${currentUser?.role === 'owner' ? 'bg-purple-50 text-purple-800' : 'hover:bg-slate-50 text-slate-700'}`}
                    >
                      <span>🏢 গাড়ির মালিক (Owner)</span>
                      <span className="text-[10px] bg-purple-200 text-purple-900 px-1.5 rounded">জহির উদ্দিন</span>
                    </button>

                    <button 
                      onClick={() => { switchRoleQuickly('admin'); setIsRoleDropdownOpen(false); }}
                      className={`w-full text-right px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${currentUser?.role === 'admin' ? 'bg-rose-50 text-rose-800' : 'hover:bg-slate-50 text-slate-700'}`}
                    >
                      <span>🛡️ সুপার অ্যাডমিন প্যানেল</span>
                      <span className="text-[10px] bg-rose-200 text-rose-900 px-1.5 rounded">অ্যাডমিন</span>
                    </button>
                  </div>

                  <div className="pt-2 mt-2 border-t border-slate-100 flex items-center space-x-1 space-x-reverse">
                    <button
                      onClick={() => { setIsAuthModalOpen(true); setIsRoleDropdownOpen(false); }}
                      className="flex-1 bg-emerald-600 text-white text-xs py-2 rounded-xl font-bold hover:bg-emerald-700 transition text-center"
                    >
                      + নতুন রেজিস্ট্রেশন / লগইন
                    </button>
                    <button
                      onClick={() => { resetAllData(); setIsRoleDropdownOpen(false); }}
                      className="p-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition"
                      title="ডাটা রিসেট করুন"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="md:hidden flex items-center justify-around bg-slate-900 text-white text-xs py-2.5 px-2 border-t border-slate-800">
        <button 
          onClick={() => setActiveTab('ride')}
          className={`flex flex-col items-center space-y-0.5 ${activeTab === 'ride' ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}
        >
          <Bike className="w-4 h-4" />
          <span>রাইড</span>
        </button>

        {currentUser?.role === 'driver' && (
          <button 
            onClick={() => setActiveTab('driver')}
            className={`flex flex-col items-center space-y-0.5 ${activeTab === 'driver' ? 'text-amber-400 font-bold' : 'text-slate-400'}`}
          >
            <Smartphone className="w-4 h-4" />
            <span>চালক</span>
          </button>
        )}

        {currentUser?.role === 'owner' && (
          <button 
            onClick={() => setActiveTab('owner')}
            className={`flex flex-col items-center space-y-0.5 ${activeTab === 'owner' ? 'text-purple-400 font-bold' : 'text-slate-400'}`}
          >
            <Settings className="w-4 h-4" />
            <span>মালিক</span>
          </button>
        )}

        {currentUser?.role === 'admin' && (
          <button 
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center space-y-0.5 ${activeTab === 'admin' ? 'text-rose-400 font-bold' : 'text-slate-400'}`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>অ্যাডমিন</span>
          </button>
        )}

        <button 
          onClick={() => setActiveTab('modules')}
          className={`flex flex-col items-center space-y-0.5 ${activeTab === 'modules' ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}
        >
          <Wallet className="w-4 h-4" />
          <span>ফিচারসমূহ</span>
        </button>

        <button 
          onClick={() => setActiveTab('tech-docs')}
          className={`flex flex-col items-center space-y-0.5 ${activeTab === 'tech-docs' ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}
        >
          <FileText className="w-4 h-4" />
          <span>ডকুমেন্টস</span>
        </button>
      </div>

      {/* PWA Manual Install Instructions Modal */}
      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 relative">
            <button 
              onClick={() => setShowInstallModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-3xl mx-auto flex items-center justify-center shadow-md">
                <Smartphone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900">📲 "চলো" অ্যাপ ইনস্টল নির্দেশিকা</h3>
              <p className="text-xs text-slate-600">
                সহজ যাত্রা, নিরাপদ পথ — আপনার মোবাইলের হোমস্ক্রিনে অ্যাপটি যোগ করতে নিচের ধাপ অনুসরণ করুন:
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-right space-y-2.5">
                <div className="flex items-start space-x-2 space-x-reverse">
                  <span className="bg-emerald-600 text-white font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0">১</span>
                  <span>আপনার ব্রাউজারের (Chrome/Safari) উপরে বা নিচে থাকা <strong>3-Dot (⋮)</strong> অথবা <strong>Share (শেয়ার)</strong> বাটনে ক্লিক করুন।</span>
                </div>
                <div className="flex items-start space-x-2 space-x-reverse">
                  <span className="bg-emerald-600 text-white font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0">২</span>
                  <span>মেনু থেকে <strong>"Add to Home Screen" (হোম স্ক্রীনে যোগ করুন)</strong> অথবা <strong>"Install App"</strong> সিলেক্ট করুন।</span>
                </div>
                <div className="flex items-start space-x-2 space-x-reverse">
                  <span className="bg-emerald-600 text-white font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0">৩</span>
                  <span><strong>"Add" / "Install"</strong> বাটনে ট্যাপ করলে অ্যাপটির আইকন আপনার মোবাইলের হোমস্ক্রিনে সাধারণ অ্যান্ড্রয়েড অ্যাপের মতো তৈরি হয়ে যাবে!</span>
                </div>
              </div>

              <button 
                onClick={() => setShowInstallModal(false)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl shadow-md transition"
              >
                বুঝতে পেরেছি, ধন্যবাদ
              </button>
            </div>
          </div>
        </div>
      )}

    </header>
  );
};

