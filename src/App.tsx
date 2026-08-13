import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { SOSModal } from './components/SOSModal';
import { RegistrationModal } from './components/RegistrationModal';
import { PassengerView } from './components/PassengerView';
import { DriverView } from './components/DriverView';
import { OwnerView } from './components/OwnerView';
import { AdminView } from './components/AdminView';
import { ModulesView } from './components/ModulesView';
import { SchemaAndDeployment } from './components/SchemaAndDeployment';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 pb-16">
      <Navbar />

      <main className="animate-in fade-in duration-300">
        {activeTab === 'ride' && <PassengerView />}
        {activeTab === 'driver' && <DriverView />}
        {activeTab === 'owner' && <OwnerView />}
        {activeTab === 'admin' && <AdminView />}
        {activeTab === 'modules' && <ModulesView />}
        {activeTab === 'tech-docs' && <SchemaAndDeployment />}
      </main>

      <SOSModal />
      <RegistrationModal />

      {/* Footer */}
      <footer className="mt-12 bg-slate-900 text-slate-400 text-xs py-6 border-t border-slate-800 text-center">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p className="font-bold text-slate-200">
            গ্রামীন রাইড • বাংলাদেশ গ্রাম ও ইউনিয়নের ডিজিটাল ইজিবাইক ও অটোরিকশা সেবামঞ্চ
          </p>
          <p className="text-[11px] text-slate-500">
            যাত্রী, চালক, মালিক এবং সুপার অ্যাডমিন ভেরিফিকেশন প্যানেল সহ সম্পূর্ণ ফাংশনাল সিস্টেম।
          </p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
