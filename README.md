# চলো (CHOLO) — গ্রামভিত্তিক ইজিবাইক ও অটোরিকশা রাইড শেয়ারিং PWA

**"সহজ যাত্রা, নিরাপদ পথ"** — বাংলাদেশের গ্রাম ও ইউনিয়ন সমূহের জন্য নির্মিত সম্পূর্ণ মোবাইল-ফার্স্ট প্রোগ্রেসিভ ওয়েব অ্যাপ (Progressive Web App - PWA)।

---

## 📌 প্ল্যাটফর্ম বিবরণী (Platform Overview)
"চলো" (CHOLO) অ্যাপটি কোনো নেটিভ এন্ড্রয়েড APK বা বাইনারির উপর নির্ভরশীল নয়। এটি শতভাগ ক্লায়েন্ট-সাইড ওয়েব-বেসড PWA যা **GitHub Pages**-এ সরাসরি হোস্ট করা সম্ভব এবং যেকোনো স্মার্টফোনের ব্রাউজার (Chrome, Safari) দিয়ে **Add to Home Screen / Install** করে সাধারণ অ্যান্ড্রয়েড বা iOS অ্যাপের মতো ব্যবহার করা যায়।

---

## 🛠️ ১. প্রজেক্ট সেটআপ ও লোকাল রান (Project Setup & Run)

### পূর্বশর্ত (Prerequisites):
- Node.js version >= 18.0.0
- npm / yarn / pnpm

### ইনস্টলেশন ধাপসমূহ:
```bash
# ১. গিট রিপোজিটরি ক্লোন করুন
git clone https://github.com/your-username/cholo.git
cd cholo

# ২. প্রয়োজনীয় ডিপেন্ডেন্সি ইনস্টল করুন
npm install

# ৩. লোকাল ডেভেলপমেন্ট সার্ভার চালু করুন (Port 3000)
npm run dev

# ৪. প্রোডাকশন বিল্ড তৈরি করুন
npm run build
```

---

## 🚀 ২. গিটহাব পেজেস ডিপ্লয়মেন্ট (GitHub Pages Deployment)

অ্যাপটি রিমোট রিপোজিটরির নাম যাই হোক না কেন কাজ করার জন্য `vite.config.ts`-এ `base: './'` সেট করা হয়েছে।

### ধাপসমূহ:
1. আপনার গিটহাব একাউন্টে একটি নতুন পাবলিক/প্রাইভেট রিপোজিটরি তৈরি করুন (`cholo`)
2. প্রোজেক্টটি পুশ করুন:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for CHOLO PWA"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/cholo.git
   git push -u origin main
   ```
3. GitHub-এ আপনার রিপোজিটরির **Settings** -> **Pages** ট্যাবে যান।
4. **Source**: Select `Deploy from a branch`
5. **Branch**: Select `main` and folder `/` (অথবা GitHub Actions ওয়ার্কফ্লো ব্যবহার করুন)।
6. Save করার পর ১-২ মিনিটের মধ্যে আপনার অ্যাপটি `https://YOUR_USERNAME.github.io/cholo/` ঠিকানায় লাইভ হয়ে যাবে!

---

## 🗄️ ৩. ডাটাবেজ ও ক্লাউড ব্যাকএন্ড কনফিগারেশন (Backend & Database Architecture)

প্রোডাকশন এনভায়রনমেন্টে ডাটাবেজ ও স্টোরেজের জন্য **Firebase (Firestore + Storage + Auth)** অথবা **Supabase/PostgreSQL** ব্যবহার নির্দেশিত।

### ৩.১ ডাটাবেজ স্কিমা (Collections / Tables)
1. **`users` (ইউজার তালিকা):**
   - `id`: string (Primary Key)
   - `name`: string
   - `phone`: string (Unique Index)
   - `passwordHash`: string
   - `role`: `'passenger' | 'driver' | 'owner' | 'admin'`
   - `status`: `'pending' | 'approved' | 'rejected' | 'suspended'`
   - `unionId`: string
   - `village`: string
   - `photoUrl`: string (Selfie)
   - `nidNumber`: string (Encrypted / Restricted)
   - `nidFrontUrl`: string (Storage Link)
   - `nidBackUrl`: string (Storage Link)
   - `walletBalance`: number

2. **`vehicles` (যানবাহন):**
   - `id`: string
   - `plateNumber`: string (e.g. "পীরগঞ্জ-ইজিবাইক-০৭")
   - `type`: `'easybike' | 'autorickshaw'`
   - `ownerId`: string
   - `driverId`: string
   - `batteryStatus`: number (0-100%)

3. **`rides` (রাইড বুকিং রেকর্ড):**
   - `id`: string
   - `passengerId`: string
   - `driverId`: string
   - `pickupStand`: string
   - `dropoffStand`: string
   - `fareAmount`: number
   - `bookingType`: `'single' | 'reserve'`
   - `status`: `'requested' | 'accepted' | 'arrived' | 'in_progress' | 'completed' | 'cancelled'`

4. **`complaints` (অভিযোগ কেন্দ্র):**
   - `id`: string
   - `complainantId`: string
   - `againstName`: string
   - `category`: string
   - `details`: string
   - `status`: `'pending' | 'investigating' | 'resolved' | 'closed'`
   - `adminNote`: string

---

## 🔒 ৪. এনআইডি নিরাপত্তা ও ফায়ারবেস সিকিউরিটি রুলস (NID Privacy & Security Rules)

> ⚠️ **গুরুত্বপূর্ণ নিরাপত্তা নির্দেশিকা:** এনআইডি নম্বর ও ছবি অত্যন্ত সংবেদনশীল ব্যক্তিগত তথ্য। যাত্রী বা চালকের প্রোফাইলে কখনো এনআইডি সর্বসাধারণের নিকট প্রদর্শন করা যাবে না। শুধুমাত্র সুনির্দিষ্ট অ্যাডমিন ভেরিফিকেশন প্যানেলে এটি অ্যাক্সেসযোগ্য থাকবে।

### `firestore.rules` সিকিউরিটি কনফিগারেশন:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isAdmin() {
      return isAuthenticated() && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    match /users/{userId} {
      // একজন ব্যবহারকারী নিজের প্রোফাইল বা অ্যাডমিন সমস্ত প্রোফাইল পড়তে পারবে
      allow read: if isAuthenticated() && (request.auth.uid == userId || isAdmin());
      allow create: if request.auth != null;
      allow update, delete: if isAdmin();
    }

    match /rides/{rideId} {
      allow read, create, update: if isAuthenticated();
    }
  }
}
```

---

## 📲 ৫. PWA ও সার্ভিস ওয়ার্কার টেস্ট করার নিয়ম (PWA & Offline Testing)

1. **Manifest Validation:**
   - ব্রাউজারে `F12` টিপে DevTools চালু করুন -> **Application** -> **Manifest** সেকশনে যান।
   - অ্যাপের নাম (`চলো`), আইকন (`192x192`, `512x512`), এবং Theme Color সঠিকভাবে লোড হচ্ছে কিনা পরীক্ষা করুন।

2. **Service Worker Validation:**
   - **Application** -> **Service Workers** সেকশনে যান।
   - `service-worker.js` সক্রিয় (Activated and running) দেখাচ্ছে কিনা তা নিশ্চিত করুন।

3. **Offline Test:**
   - DevTools-এর **Network** ট্যাবে গিয়ে **Offline** মোড সিলেক্ট করুন।
   - পেজ রিফ্রেশ করলেও অ্যাপটি ক্যাশড ফাইল (App Shell) থেকে নিরবচ্ছিন্নভাবে চালু হবে।

4. **Add to Home Screen (Chrome/Android Test):**
   - অ্যান্ড্রয়েড ক্রোম ব্রাউজারে ওয়েবসাইটটিতে প্রবেশ করলে নেভিগেশন বারে **"📲 অ্যাপ ইনস্টল করুন"** প্রম্পট আসবে।
   - ক্লিক করলে অ্যাপটি মোবাইলের হোমস্ক্রিনে অ্যাপ আইকন সহ ইনস্টল হয়ে যাবে।

---

## 🔐 ৬. এনভায়রনমেন্ট ভেরিয়েবলসমূহ (`.env.example`)

```env
# Client side config (Public)
VITE_APP_TITLE="চলো (CHOLO)"
VITE_FIREBASE_API_KEY=""
VITE_FIREBASE_AUTH_DOMAIN=""
VITE_FIREBASE_PROJECT_ID=""
VITE_FIREBASE_STORAGE_BUCKET=""
```

---

## 📋 Production Security Checklist
- [x] NID front/back images strictly restricted to Admin Verification panel
- [x] Service Worker caching app shell for rural low-connectivity areas
- [x] Responsive layout optimized for all mobile screen dimensions
- [x] Role-based permissions for Passenger, Driver, Owner, and Admin
- [x] Emergency SOS broadcast to 999 and Union Control Room
