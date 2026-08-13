import React, { useState } from 'react';
import { FileText, Code2, Database, ShieldCheck, HardDrive, Smartphone, Check, Copy } from 'lucide-react';

export const SchemaAndDeployment: React.FC = () => {
  const [activeDocTab, setActiveDocTab] = useState<'schema' | 'auth' | 'rules' | 'apk'>('schema');
  const [copiedSection, setCopiedSection] = useState('');

  const copyToClipboard = (text: string, sectionName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionName);
    setTimeout(() => setCopiedSection(''), 2000);
  };

  const projectStructureText = `
/
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── types.ts                     # TypeScript Interfaces (User, Ride, Vehicle, etc.)
│   ├── context/
│   │   └── AppContext.tsx           # Global State Engine & LocalStorage Persistence
│   ├── data/
│   │   └── mockData.ts              # Seed data for Unions, Stands, Seed Users, Fares
│   └── components/
│       ├── Navbar.tsx               # Top Bar, Role Switcher, Pending Banner, Notifs
│       ├── RegistrationModal.tsx    # NID + Photo Registration & Verification Queue
│       ├── PassengerView.tsx        # Ride Hailing, Stand Selectors, Fare Engine, Map
│       ├── DriverView.tsx           # Driver Duty Switch, Accept Ride, Wallet & QR Code
│       ├── OwnerView.tsx            # Vehicle Registration, Driver Assignment, Earnings
│       ├── AdminView.tsx            # Super Admin Verification Desk, NID Reviewer, Fares
│       ├── SOSModal.tsx             # Emergency SOS 999 & Admin Broadcast
│       ├── ReceiptModal.tsx         # Digital Trip Receipt with generated QR
│       ├── ModulesView.tsx          # bKash/Nagad Wallet, Push Notifications, Multi-Union
│       └── SchemaAndDeployment.tsx  # DB Schema, Auth, Security Rules & APK Guide
`;

  const dbSchemaCode = `
// Firestore / PostgreSQL Collection Specifications

// 1. users Collection
interface UserDocument {
  id: string;                      // Unique ID (e.g., u-12345)
  name: string;                    // Full Name (e.g. "রফিকুল ইসলাম")
  phone: string;                   // Phone Number (Index)
  role: 'passenger' | 'driver' | 'owner' | 'admin';
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  unionId: string;                 // e.g. "u1"
  village: string;                 // e.g. "কৃষ্ণপুর"
  photoUrl: string;                // Profile/Selfie photo URL
  nidNumber: string;               // NID Number
  nidFrontUrl: string;             // NID Front Image Storage URL
  nidBackUrl: string;              // NID Back Image Storage URL
  registeredAt: timestamp;
  approvedAt?: timestamp;
  rating?: number;
  walletBalance: number;
  vehicleId?: string;              // For Driver/Owner
}

// 2. vehicles Collection
interface VehicleDocument {
  id: string;
  plateNumber: string;             // e.g. "পীরগঞ্জ-ইজিবাইক-০৭"
  type: 'easybike' | 'autorickshaw' | 'toto';
  ownerId: string;                 // Reference to users collection
  driverId?: string;               // Reference to assigned driver
  batteryStatus: number;           // Battery percentage (e.g. 85)
  status: 'active' | 'maintenance' | 'inactive';
  capacity: number;
  modelYear: string;
}

// 3. rides Collection
interface RideDocument {
  id: string;
  passengerId: string;
  passengerName: string;
  passengerPhone: string;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  vehiclePlate?: string;
  pickupUnion: string;
  pickupVillage: string;
  pickupStand: string;
  dropoffUnion: string;
  dropoffVillage: string;
  dropoffStand: string;
  vehicleType: string;
  bookingType: 'single' | 'reserved';
  passengerCount: number;
  distanceKm: number;
  fareAmount: number;
  paymentMethod: 'cash' | 'bkash' | 'nagad' | 'wallet';
  paymentStatus: 'pending' | 'paid';
  status: 'requested' | 'accepted' | 'arrived' | 'in_progress' | 'completed' | 'cancelled';
  createdAt: timestamp;
  startedAt?: timestamp;
  completedAt?: timestamp;
}

// 4. fare_rules Collection
interface FareRuleDocument {
  id: string;
  fromUnion: string;
  fromStand: string;
  toUnion: string;
  toStand: string;
  baseFareSingle: number;
  baseFareReserve: number;
  distanceKm: number;
}
`;

  const securityRulesCode = `
// firestore.rules Security Rules Configuration

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isApproved() {
      return isAuthenticated() && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.status == 'approved';
    }

    function isAdmin() {
      return isAuthenticated() && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Users Collection
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow create: if request.auth != null && request.resource.data.status == 'pending';
      allow update, delete: if isAdmin() || (request.auth.uid == userId && request.resource.data.status == resource.data.status);
    }

    // Rides Collection
    match /rides/{rideId} {
      allow read: if isApproved();
      allow create: if isApproved();
      allow update: if isApproved() && (
        resource.data.passengerId == request.auth.uid ||
        resource.data.driverId == request.auth.uid ||
        isAdmin()
      );
    }

    // Vehicles & Fares
    match /vehicles/{vehicleId} {
      allow read: if isApproved();
      allow write: if isApproved() && (isAdmin() || request.auth.uid == resource.data.ownerId);
    }

    match /fare_rules/{fareId} {
      allow read: if isAuthenticated();
      allow write: if isAdmin();
    }
  }
}
`;

  const apkGuideText = `
📱 Android APK Build & PWA Instructions:

১. Capacitor setup command:
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap init GraminRide com.gramin.ride --web-dir dist

2. Vite Build & Sync:
   npm run build
   npx cap add android
   npx cap copy
   npx cap open android

3. Android Studio - Generate Signed APK:
   - Build -> Generate Signed Bundle / APK -> Select APK -> KeyStore password -> V2 Signature.
   - APK output folder: /android/app/release/app-release.apk

৪. PWA Progressive Web App Option:
   - Add manifest.json in /public folder
   - Service worker enabled for offline village operation without internet dropouts!
`;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Top Header */}
      <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Code2 className="w-7 h-7 text-emerald-400" />
            <h1 className="text-2xl font-black">প্রজেক্ট ডকুমেন্টেশন, স্কিমা ও সিকিউরিটি রুলস</h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            ডাটাবেজ আর্কিটেকচার, ফায়ারবেস অথেন্টিকেশন, সিকিউরিটি রুলস এবং অ্যান্ডয়েড APK বিল্ড নির্দেশিকা
          </p>
        </div>
      </div>

      {/* Docs Sub-Tabs */}
      <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm space-x-2 space-x-reverse overflow-x-auto">
        <button 
          onClick={() => setActiveDocTab('schema')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 space-x-reverse ${activeDocTab === 'schema' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <Database className="w-4 h-4" />
          <span>ডাটাবেজ স্কিমা ও প্রজেক্ট স্ট্রাকচার</span>
        </button>

        <button 
          onClick={() => setActiveDocTab('auth')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 space-x-reverse ${activeDocTab === 'auth' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>অথেন্টিকেশন ও স্টোরেজ</span>
        </button>

        <button 
          onClick={() => setActiveDocTab('rules')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 space-x-reverse ${activeDocTab === 'rules' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <HardDrive className="w-4 h-4" />
          <span>ফায়ারবেস সিকিউরিটি রুলস</span>
        </button>

        <button 
          onClick={() => setActiveDocTab('apk')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 space-x-reverse ${activeDocTab === 'apk' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <Smartphone className="w-4 h-4" />
          <span>অ্যান্ড্রয়েড APK বিল্ড গাইড</span>
        </button>
      </div>

      {/* Content 1: Project Structure & DB Schema */}
      {activeDocTab === 'schema' && (
        <div className="space-y-6">
          
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-3">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="font-bold text-slate-900 text-sm">১. সম্পূর্ণ প্রজেক্ট ডিরেক্টরি স্ট্রাকচার (Project Structure)</h3>
              <button 
                onClick={() => copyToClipboard(projectStructureText, 'struct')}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1 rounded-lg font-bold flex items-center space-x-1 space-x-reverse"
              >
                {copiedSection === 'struct' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSection === 'struct' ? 'কপি হয়েছে' : 'কপি করুন'}</span>
              </button>
            </div>
            <pre className="p-4 bg-slate-900 text-slate-200 rounded-2xl text-xs font-mono overflow-x-auto leading-relaxed">
              {projectStructureText}
            </pre>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-3">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="font-bold text-slate-900 text-sm">২. ডাটাবেজ কলেকশন স্কিমা (Firestore / PostgreSQL Document Models)</h3>
              <button 
                onClick={() => copyToClipboard(dbSchemaCode, 'dbschema')}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1 rounded-lg font-bold flex items-center space-x-1 space-x-reverse"
              >
                {copiedSection === 'dbschema' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSection === 'dbschema' ? 'কপি হয়েছে' : 'কপি করুন'}</span>
              </button>
            </div>
            <pre className="p-4 bg-slate-900 text-emerald-400 rounded-2xl text-xs font-mono overflow-x-auto leading-relaxed">
              {dbSchemaCode}
            </pre>
          </div>

        </div>
      )}

      {/* Content 2: Auth Configuration */}
      {activeDocTab === 'auth' && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-4">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
            অথেন্টিকেশন ও ক্লাউড স্টোরেজ সেটআপ কনফিগারেশন
          </h3>

          <div className="space-y-3 text-xs text-slate-700">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm">১. ফায়ারবেস অথেন্টিকেশন (Phone OTP & Custom Claims):</h4>
              <p>
                - বাংলাদেশের গ্রাম ও ইউনিয়নের ইজিবাইক চালক ও যাত্রীদের সুবিধার্থে এসএমএস এর মাধ্যমে ফোন নম্বর OTP অথেন্টিকেশন যুক্ত করার বিধান রয়েছে।
              </p>
              <p>
                - রেজিস্টার্ড ইউজারের রোল (<code className="font-mono bg-white px-1">passenger</code>, <code className="font-mono bg-white px-1">driver</code>, <code className="font-mono bg-white px-1">owner</code>, <code className="font-mono bg-white px-1">admin</code>) ও ভেরিফিকেশন স্ট্যাটাস (<code className="font-mono bg-white px-1">pending</code>, <code className="font-mono bg-white px-1">approved</code>) Custom Claims হিসেবে সেট থাকবে।
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm">২. ক্লাউড স্টোরেজ ফর এনআইডি ও ছবি (Firebase Cloud Storage Bucket):</h4>
              <p>- বাকেট ডিরেক্টরি ১: <code className="font-mono text-emerald-700">/users/{`{userId}`}/profile.jpg</code> (Passport Photo)</p>
              <p>- বাকেট ডিরেক্টরি ২: <code className="font-mono text-emerald-700">/users/{`{userId}`}/nid_front.jpg</code> (NID Front Image)</p>
              <p>- বাকেট ডিরেক্টরি ৩: <code className="font-mono text-emerald-700">/users/{`{userId}`}/nid_back.jpg</code> (NID Back Image)</p>
            </div>
          </div>
        </div>
      )}

      {/* Content 3: Security Rules */}
      {activeDocTab === 'rules' && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-3">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
            <h3 className="font-bold text-slate-900 text-sm">ফায়ারবেস ফায়ারস্টোর সিকিউরিটি রুলস (firestore.rules)</h3>
            <button 
              onClick={() => copyToClipboard(securityRulesCode, 'secrules')}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1 rounded-lg font-bold flex items-center space-x-1 space-x-reverse"
            >
              {copiedSection === 'secrules' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSection === 'secrules' ? 'কপি হয়েছে' : 'কপি করুন'}</span>
            </button>
          </div>
          <pre className="p-4 bg-slate-900 text-amber-300 rounded-2xl text-xs font-mono overflow-x-auto leading-relaxed">
            {securityRulesCode}
          </pre>
        </div>
      )}

      {/* Content 4: Android APK Instructions */}
      {activeDocTab === 'apk' && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
            <h3 className="font-bold text-slate-900 text-sm">অ্যান্ড্রয়েড APK বিল্ড নির্দেশিকা (Android APK Build Guide)</h3>
            <button 
              onClick={() => copyToClipboard(apkGuideText, 'apkguide')}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1 rounded-lg font-bold flex items-center space-x-1 space-x-reverse"
            >
              {copiedSection === 'apkguide' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSection === 'apkguide' ? 'কপি হয়েছে' : 'কপি করুন'}</span>
            </button>
          </div>
          <pre className="p-4 bg-slate-900 text-teal-300 rounded-2xl text-xs font-mono overflow-x-auto leading-relaxed">
            {apkGuideText}
          </pre>
        </div>
      )}

    </div>
  );
};
