import { User, Vehicle, FareRule, UnionArea, RideRequest, Complaint, AppNotification } from '../types';

export const INITIAL_UNIONS: UnionArea[] = [
  {
    id: 'u1',
    name: '১নং সোনাকান্দা ইউনিয়ন',
    upazila: 'পীরগঞ্জ',
    villages: ['কৃষ্ণপুর', 'মাঝিপাড়া', 'কাজীপাড়া', 'চরগ্রাম', 'সোনাকান্দা উত্তর'],
    stands: ['সোনাকান্দা বাজার মোড়', 'হাইস্কুল চত্বর', 'ডিগ্রি কলেজ স্ট্যান্ড', 'হাসপাতাল রোড']
  },
  {
    id: 'u2',
    name: '২নং ধানুকা ইউনিয়ন',
    upazila: 'পীরগঞ্জ',
    villages: ['ধানুকা পূর্ব', 'নয়নপুর', 'পুকুরপাড়', 'হলদিবাড়ী'],
    stands: ['ধানুকা চৌরাস্তা', 'নয়নপুর ব্রিজ মোড়', 'ধানুকা বটতলা']
  },
  {
    id: 'u3',
    name: '৩নং রামপুর ইউনিয়ন',
    upazila: 'পীরগঞ্জ',
    villages: ['রামপুর কেন্দ্র', 'মীরপাড়া', 'শান্তিপুর', 'চক রামপুর'],
    stands: ['রামপুর স্টেশন মোড়', 'মীরপাড়া বাজার', 'রামপুর স্বাস্থ্য কমপ্লেক্স']
  },
  {
    id: 'u4',
    name: '৪নং চরপাড়া ইউনিয়ন',
    upazila: 'পীরগঞ্জ',
    villages: ['চরপাড়া পশ্চিম', 'খাদিমপুর', 'নদীতীর', 'বড়ইবাড়ী'],
    stands: ['চরপাড়া খেয়াঘাট মোড়', 'খাদিমপুর তিনরাস্তা', 'বড়ইবাড়ী স্ট্যান্ড']
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'u-pass-1',
    name: 'মো: রফিকুল ইসলাম',
    phone: '01711223344',
    role: 'passenger',
    status: 'approved',
    unionId: 'u1',
    village: 'কৃষ্ণপুর',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    nidNumber: '19922691234567891',
    nidFrontUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    nidBackUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=600',
    registeredAt: '2026-08-01T10:00:00Z',
    approvedAt: '2026-08-01T11:00:00Z',
    rating: 4.9,
    walletBalance: 350
  },
  {
    id: 'u-pass-2',
    name: 'মোসাম্মৎ সুলতানা বেগম',
    phone: '01811998877',
    role: 'passenger',
    status: 'pending',
    unionId: 'u2',
    village: 'ধানুকা পূর্ব',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
    nidNumber: '19882699876543210',
    nidFrontUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    nidBackUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=600',
    registeredAt: '2026-08-12T14:30:00Z',
    walletBalance: 120
  },
  {
    id: 'u-driver-1',
    name: 'আব্দুল কুদ্দুস (ড্রাইভার)',
    phone: '01912345678',
    role: 'driver',
    status: 'approved',
    unionId: 'u1',
    village: 'কাজীপাড়া',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    nidNumber: '19852693344556677',
    nidFrontUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    nidBackUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=600',
    registeredAt: '2026-08-02T09:00:00Z',
    approvedAt: '2026-08-02T10:00:00Z',
    rating: 4.8,
    walletBalance: 850,
    vehicleId: 'v1'
  },
  {
    id: 'u-driver-2',
    name: 'সাইফুল ইসলাম (নতুন চালক)',
    phone: '01655443322',
    role: 'driver',
    status: 'pending',
    unionId: 'u3',
    village: 'রামপুর কেন্দ্র',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250',
    nidNumber: '19952691122334455',
    nidFrontUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    nidBackUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=600',
    registeredAt: '2026-08-13T02:00:00Z',
    walletBalance: 0
  },
  {
    id: 'u-owner-1',
    name: 'হাজী জহির উদ্দিন (মালিক)',
    phone: '01799887766',
    role: 'owner',
    status: 'approved',
    unionId: 'u1',
    village: 'সোনাকান্দা উত্তর',
    photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=250',
    nidNumber: '19752690011223344',
    nidFrontUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    nidBackUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=600',
    registeredAt: '2026-07-20T08:00:00Z',
    approvedAt: '2026-07-20T09:00:00Z',
    rating: 5.0,
    walletBalance: 4200
  },
  {
    id: 'u-admin-1',
    name: 'সুপার সিস্টেম অ্যাডমিন',
    phone: '01700000000',
    role: 'admin',
    status: 'approved',
    unionId: 'u1',
    village: 'পীরগঞ্জ সদর',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    nidNumber: '19800000000000000',
    nidFrontUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    nidBackUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=600',
    registeredAt: '2026-01-01T00:00:00Z',
    approvedAt: '2026-01-01T00:00:00Z',
    walletBalance: 25000
  }
];

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    plateNumber: 'পীরগঞ্জ-ইজিবাইক-০৭',
    type: 'easybike',
    ownerId: 'u-owner-1',
    driverId: 'u-driver-1',
    batteryStatus: 85,
    status: 'active',
    capacity: 5,
    modelYear: '২০২৪'
  },
  {
    id: 'v2',
    plateNumber: 'পীরগঞ্জ-অটোরিকশা-১২',
    type: 'autorickshaw',
    ownerId: 'u-owner-1',
    driverId: undefined,
    batteryStatus: 92,
    status: 'active',
    capacity: 4,
    modelYear: '২০২৫'
  },
  {
    id: 'v3',
    plateNumber: 'পীরগঞ্জ-টোটো-০৪',
    type: 'toto',
    ownerId: 'u-owner-1',
    driverId: undefined,
    batteryStatus: 45,
    status: 'maintenance',
    capacity: 5,
    modelYear: '২০২৩'
  }
];

export const INITIAL_FARES: FareRule[] = [
  {
    id: 'f1',
    fromUnion: '১নং সোনাকান্দা ইউনিয়ন',
    fromStand: 'সোনাকান্দা বাজার মোড়',
    toUnion: '১নং সোনাকান্দা ইউনিয়ন',
    toStand: 'ডিগ্রি কলেজ স্ট্যান্ড',
    baseFareSingle: 15,
    baseFareReserve: 60,
    distanceKm: 2.5
  },
  {
    id: 'f2',
    fromUnion: '১নং সোনাকান্দা ইউনিয়ন',
    fromStand: 'সোনাকান্দা বাজার মোড়',
    toUnion: '২নং ধানুকা ইউনিয়ন',
    toStand: 'ধানুকা চৌরাস্তা',
    baseFareSingle: 25,
    baseFareReserve: 100,
    distanceKm: 4.8
  },
  {
    id: 'f3',
    fromUnion: '১নং সোনাকান্দা ইউনিয়ন',
    fromStand: 'হাইস্কুল চত্বর',
    toUnion: '৩নং রামপুর ইউনিয়ন',
    toStand: 'রামপুর স্টেশন মোড়',
    baseFareSingle: 30,
    baseFareReserve: 120,
    distanceKm: 6.2
  },
  {
    id: 'f4',
    fromUnion: '২নং ধানুকা ইউনিয়ন',
    fromStand: 'নয়নপুর ব্রিজ মোড়',
    toUnion: '৪নং চরপাড়া ইউনিয়ন',
    toStand: 'চরপাড়া খেয়াঘাট মোড়',
    baseFareSingle: 35,
    baseFareReserve: 140,
    distanceKm: 7.5
  }
];

export const INITIAL_RIDES: RideRequest[] = [
  {
    id: 'ride-101',
    passengerId: 'u-pass-1',
    passengerName: 'মো: রফিকুল ইসলাম',
    passengerPhone: '01711223344',
    driverId: 'u-driver-1',
    driverName: 'আব্দুল কুদ্দুস (ড্রাইভার)',
    driverPhone: '01912345678',
    driverPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    vehiclePlate: 'পীরগঞ্জ-ইজিবাইক-০৭',
    pickupUnion: '১নং সোনাকান্দা ইউনিয়ন',
    pickupVillage: 'কৃষ্ণপুর',
    pickupStand: 'সোনাকান্দা বাজার মোড়',
    dropoffUnion: '১নং সোনাকান্দা ইউনিয়ন',
    dropoffVillage: 'কাজীপাড়া',
    dropoffStand: 'ডিগ্রি কলেজ স্ট্যান্ড',
    vehicleType: 'easybike',
    bookingType: 'single',
    passengerCount: 1,
    distanceKm: 2.5,
    fareAmount: 15,
    paymentMethod: 'cash',
    paymentStatus: 'paid',
    status: 'completed',
    createdAt: '2026-08-13T03:00:00Z',
    startedAt: '2026-08-13T03:05:00Z',
    completedAt: '2026-08-13T03:15:00Z',
    rating: 5,
    feedback: 'খুব চমৎকার ও দ্রুত সার্ভিস!'
  }
];

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'cmp-1',
    userId: 'u-pass-1',
    userName: 'মো: রফিকুল ইসলাম',
    userRole: 'passenger',
    againstType: 'driver',
    againstName: 'ইজিবাইক চালক আলমগীর',
    title: 'অতিরিক্ত ভাড়া দাবি',
    description: 'নির্ধারিত ২০ টাকার জায়গায় ৩০ টাকা দাবি করা হয়েছিল।',
    status: 'investigating',
    createdAt: '2026-08-10T11:20:00Z'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    userId: 'u-pass-1',
    title: 'স্বাগতম গ্রামীন রাইডে!',
    message: 'আপনার অ্যাকাউন্টটি অনুমোদিত হয়েছে। এখন যেকোনো রুটে ইজিবাইক কল করুন।',
    type: 'success',
    createdAt: '2026-08-01T11:00:00Z',
    read: true
  },
  {
    id: 'notif-2',
    userId: 'u-pass-2',
    title: 'যাচাইকরণ অপেক্ষমাণ',
    message: 'আপনার এনআইডি ও ছবি পর্যালোচনার জন্য জমা রয়েছে। খুব দ্রুত অনুমোদন দেয়া হবে।',
    type: 'warning',
    createdAt: '2026-08-12T14:30:00Z',
    read: false
  }
];
