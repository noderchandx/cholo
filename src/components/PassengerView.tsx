import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bike, MapPin, Navigation, DollarSign, Users, PhoneCall, 
  CheckCircle2, Star, AlertTriangle, ShieldCheck, Clock, Share2, 
  RefreshCw, FileText, ChevronRight, MessageSquare
} from 'lucide-react';
import { VehicleType, SeatBookingType, RideRequest } from '../types';
import { ReceiptModal } from './ReceiptModal';

export const PassengerView: React.FC = () => {
  const { 
    currentUser, 
    unions, 
    fares, 
    createRideRequest, 
    activeRide, 
    updateRideStatus,
    addComplaint,
    vehicles,
    setIsAuthModalOpen
  } = useApp();

  // Route Selections
  const [pickupUnionId, setPickupUnionId] = useState(unions[0]?.id || 'u1');
  const [pickupStand, setPickupStand] = useState(unions[0]?.stands[0] || 'সোনাকান্দা বাজার মোড়');
  const [dropoffUnionId, setDropoffUnionId] = useState(unions[0]?.id || 'u1');
  const [dropoffStand, setDropoffStand] = useState(unions[0]?.stands[1] || 'ডিগ্রি কলেজ স্ট্যান্ড');

  const [vehicleType, setVehicleType] = useState<VehicleType>('easybike');
  const [bookingType, setBookingType] = useState<SeatBookingType>('single');
  const [passengerCount, setPassengerCount] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'bkash' | 'nagad' | 'wallet'>('cash');

  // Modals & Feedback
  const [selectedReceiptRide, setSelectedReceiptRide] = useState<RideRequest | null>(null);
  const [rating, setRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');
  const [isRatingSubmitted, setIsRatingSubmitted] = useState(false);

  const [complaintTitle, setComplaintTitle] = useState('');
  const [complaintDesc, setComplaintDesc] = useState('');
  const [isComplaintOpen, setIsComplaintOpen] = useState(false);
  const [isComplaintSubmitted, setIsComplaintSubmitted] = useState(false);

  // Helper calculation for Fare
  const pickupUnion = unions.find(u => u.id === pickupUnionId);
  const dropoffUnion = unions.find(u => u.id === dropoffUnionId);

  const foundFareRule = fares.find(f => 
    (f.fromStand === pickupStand && f.toStand === dropoffStand) ||
    (f.fromStand === dropoffStand && f.toStand === pickupStand)
  );

  const distanceKm = foundFareRule ? foundFareRule.distanceKm : 3.5;
  const baseSingleFare = foundFareRule ? foundFareRule.baseFareSingle : 20;
  const baseReserveFare = foundFareRule ? foundFareRule.baseFareReserve : 80;

  const calculatedFare = bookingType === 'reserved'
    ? baseReserveFare
    : baseSingleFare * passengerCount;

  const handleBookRide = () => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
      return;
    }

    if (currentUser.status === 'pending') {
      alert('আপনার অ্যাকাউন্টটি পেন্ডিং অবস্থায় রয়েছে। অ্যাডমিন কর্তৃক অনুমোদিত হলেই রাইড বুক করতে পারবেন।');
      return;
    }

    createRideRequest({
      passengerId: currentUser.id,
      passengerName: currentUser.name,
      passengerPhone: currentUser.phone,
      pickupUnion: pickupUnion?.name || '',
      pickupVillage: pickupUnion?.villages[0] || '',
      pickupStand,
      dropoffUnion: dropoffUnion?.name || '',
      dropoffVillage: dropoffUnion?.villages[0] || '',
      dropoffStand,
      vehicleType,
      bookingType,
      passengerCount,
      distanceKm,
      fareAmount: calculatedFare,
      paymentMethod,
      paymentStatus: 'pending'
    });
  };

  const handleCancelRide = () => {
    if (activeRide) {
      updateRideStatus(activeRide.id, 'cancelled');
    }
  };

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    addComplaint({
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: 'passenger',
      againstType: 'driver',
      againstName: activeRide?.driverName || 'চালকের বিরুদ্ধে',
      title: complaintTitle,
      description: complaintDesc
    });
    setIsComplaintSubmitted(true);
    setTimeout(() => {
      setIsComplaintSubmitted(false);
      setIsComplaintOpen(false);
      setComplaintTitle('');
      setComplaintDesc('');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <span className="bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            গ্রামীন ডিজিটাল রাইড
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2 leading-tight">
            গ্রাম ও ইউনিয়নের ইজিবাইক কল করুন ১-ক্লিকে
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-2">
            নিকটস্থ স্ট্যান্ডের সঠিক ইজিবাইক বা অটোরিকশা আপনার কাছে পৌঁছে যাবে। দূরত্বভিত্তিক নির্ধারিত সঠিক ভাড়া প্রদান করুন।
          </p>
        </div>
        <div className="absolute left-4 bottom-0 opacity-10 pointer-events-none hidden md:block">
          <Bike className="w-64 h-64 text-white" />
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Ride Booking Form or Active Ride Status */}
        <div className="lg:col-span-5 space-y-6">
          
          {activeRide ? (
            /* Active Ride Tracker Card */
            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-lg border-2 border-emerald-500 space-y-5 animate-in fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="font-extrabold text-slate-900 text-sm">
                    {activeRide.status === 'requested' && 'চালকের খোঁজ করা হচ্ছে...'}
                    {activeRide.status === 'accepted' && 'চালক রাইড গ্রহণ করেছেন!'}
                    {activeRide.status === 'in_progress' && 'যাত্রা চলমান রয়েছে 🚗'}
                  </span>
                </div>
                <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                  আইডি: #{activeRide.id}
                </span>
              </div>

              {/* Ride Route Summary */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
                <div className="flex items-start space-x-2 space-x-reverse">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 font-bold block">পিকআপ স্ট্যান্ড</span>
                    <span className="font-extrabold text-slate-800">{activeRide.pickupStand}</span>
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-2 flex items-start space-x-2 space-x-reverse">
                  <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 font-bold block">গন্তব্য স্ট্যান্ড</span>
                    <span className="font-extrabold text-slate-800">{activeRide.dropoffStand}</span>
                  </div>
                </div>
              </div>

              {/* Driver Details (If Accepted) */}
              {activeRide.driverName ? (
                <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 flex items-center justify-between">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <img 
                      src={activeRide.driverPhoto || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250'} 
                      alt="Driver" 
                      className="w-12 h-12 rounded-full object-cover border-2 border-emerald-600"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{activeRide.driverName}</h4>
                      <p className="text-xs text-slate-600 font-mono">প্লেট: {activeRide.vehiclePlate || 'পীরগঞ্জ-ইজিবাইক-০৭'}</p>
                      <div className="flex items-center text-amber-500 text-xs mt-0.5">
                        <Star className="w-3.5 h-3.5 fill-current ml-0.5" />
                        <span className="font-bold">৪.৮</span>
                      </div>
                    </div>
                  </div>

                  <a 
                    href={`tel:${activeRide.driverPhone}`}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-2xl flex items-center justify-center shadow-md shadow-emerald-200 transition"
                    title="চালককে কল দিন"
                  >
                    <PhoneCall className="w-5 h-5" />
                  </a>
                </div>
              ) : (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-center space-y-2">
                  <RefreshCw className="w-6 h-6 text-amber-600 animate-spin mx-auto" />
                  <p className="text-xs text-amber-900 font-bold">নিকটস্থ সকল ইজিবাইক চালকের ফোনে নোটিফিকেশন গেছে...</p>
                  <p className="text-[11px] text-amber-700">খুব শীঘ্রই চালক গ্রহণ করবেন।</p>
                </div>
              )}

              {/* Fare & Receipt Buttons */}
              <div className="flex items-center justify-between bg-slate-900 text-white p-4 rounded-2xl">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">নির্ধারিত ভাড়া</span>
                  <span className="text-xl font-extrabold text-emerald-400">৳{activeRide.fareAmount}</span>
                </div>
                <button 
                  onClick={() => setSelectedReceiptRide(activeRide)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl flex items-center space-x-1 space-x-reverse transition"
                >
                  <FileText className="w-4 h-4" />
                  <span>ডিজিটাল রসিদ</span>
                </button>
              </div>

              {/* Controls */}
              <div className="flex space-x-2 space-x-reverse">
                <button 
                  onClick={handleCancelRide}
                  className="w-full bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 border border-slate-200 font-bold text-xs py-2.5 rounded-xl transition"
                >
                  রাইড বাতিল করুন
                </button>
                <button 
                  onClick={() => setIsComplaintOpen(true)}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold text-xs py-2.5 rounded-xl flex items-center justify-center space-x-1 space-x-reverse transition"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>অভিযোগ জমা</span>
                </button>
              </div>

            </div>
          ) : (
            /* Ride Booking Card */
            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-lg border border-slate-200 space-y-5">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 space-x-reverse">
                  <Navigation className="w-5 h-5 text-emerald-600" />
                  <span>রাইড বুকিং তথ্য</span>
                </h2>
                <span className="text-xs text-slate-500 font-mono">ইউনিয়ন টু ইউনিয়ন</span>
              </div>

              {/* Pickup Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block flex items-center space-x-1 space-x-reverse">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span>১. পিকআপ ইউনিয়ন ও স্ট্যান্ড সিলেক্ট করুন:</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <select 
                    value={pickupUnionId}
                    onChange={(e) => {
                      const uId = e.target.value;
                      setPickupUnionId(uId);
                      const u = unions.find(x => x.id === uId);
                      if (u && u.stands.length > 0) setPickupStand(u.stands[0]);
                    }}
                    className="text-xs p-2.5 border border-slate-300 rounded-xl bg-white font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    {unions.map(u => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>

                  <select 
                    value={pickupStand}
                    onChange={(e) => setPickupStand(e.target.value)}
                    className="text-xs p-2.5 border border-slate-300 rounded-xl bg-white font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    {pickupUnion?.stands.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dropoff Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block flex items-center space-x-1 space-x-reverse">
                  <MapPin className="w-4 h-4 text-rose-600" />
                  <span>২. গন্তব্য ইউনিয়ন ও স্ট্যান্ড সিলেক্ট করুন:</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <select 
                    value={dropoffUnionId}
                    onChange={(e) => {
                      const uId = e.target.value;
                      setDropoffUnionId(uId);
                      const u = unions.find(x => x.id === uId);
                      if (u && u.stands.length > 0) setDropoffStand(u.stands[0]);
                    }}
                    className="text-xs p-2.5 border border-slate-300 rounded-xl bg-white font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    {unions.map(u => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>

                  <select 
                    value={dropoffStand}
                    onChange={(e) => setDropoffStand(e.target.value)}
                    className="text-xs p-2.5 border border-slate-300 rounded-xl bg-white font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    {dropoffUnion?.stands.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Vehicle Type Choice */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">৩. গাড়ির ধরন নির্বাচন করুন:</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setVehicleType('easybike')}
                    className={`p-2.5 rounded-2xl border text-center font-bold text-xs flex flex-col items-center space-y-1 transition ${vehicleType === 'easybike' ? 'bg-emerald-50 border-emerald-600 text-emerald-800 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600'}`}
                  >
                    <span className="text-lg">🛺</span>
                    <span>ইজিবাইক</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVehicleType('autorickshaw')}
                    className={`p-2.5 rounded-2xl border text-center font-bold text-xs flex flex-col items-center space-y-1 transition ${vehicleType === 'autorickshaw' ? 'bg-emerald-50 border-emerald-600 text-emerald-800 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600'}`}
                  >
                    <span className="text-lg">🛺</span>
                    <span>অটোরিকশা</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVehicleType('toto')}
                    className={`p-2.5 rounded-2xl border text-center font-bold text-xs flex flex-col items-center space-y-1 transition ${vehicleType === 'toto' ? 'bg-emerald-50 border-emerald-600 text-emerald-800 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600'}`}
                  >
                    <span className="text-lg">🛺</span>
                    <span>টোটো গাড়ি</span>
                  </button>
                </div>
              </div>

              {/* Booking Seat Mode (Single / Reserve) */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <label className="text-xs font-bold text-slate-700 block mb-1">বুকিং ক্যাটাগরি:</label>
                  <div className="space-y-1">
                    <label className="flex items-center space-x-2 space-x-reverse cursor-pointer text-xs">
                      <input 
                        type="radio" 
                        name="bookingType" 
                        value="single" 
                        checked={bookingType === 'single'} 
                        onChange={() => setBookingType('single')}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>একক আসন (শেয়ার্ড)</span>
                    </label>
                    <label className="flex items-center space-x-2 space-x-reverse cursor-pointer text-xs">
                      <input 
                        type="radio" 
                        name="bookingType" 
                        value="reserved" 
                        checked={bookingType === 'reserved'} 
                        onChange={() => setBookingType('reserved')}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="font-bold text-emerald-800">পুরো গাড়ি রিজার্ভ</span>
                    </label>
                  </div>
                </div>

                {bookingType === 'single' ? (
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                    <label className="text-xs font-bold text-slate-700 block mb-1">যাত্রী সংখ্যা:</label>
                    <select 
                      value={passengerCount}
                      onChange={(e) => setPassengerCount(Number(e.target.value))}
                      className="w-full text-xs p-2 border border-slate-300 rounded-xl bg-white font-bold"
                    >
                      <option value={1}>১ জন আসন (৳{baseSingleFare})</option>
                      <option value={2}>২ জন আসন (৳{baseSingleFare * 2})</option>
                      <option value={3}>৩ জন আসন (৳{baseSingleFare * 3})</option>
                    </select>
                  </div>
                ) : (
                  <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200">
                    <span className="text-[11px] font-bold text-emerald-900 block">রিজার্ভ চুক্তি:</span>
                    <p className="text-[11px] text-emerald-700 mt-0.5">
                      পুরো গাড়ি কেবল আপনার পরিবারের জন্য। সরাসরি কোনো পোলিং ছাড়া দ্রুত পৌঁছাবে।
                    </p>
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">পরিশোধের মাধ্যম:</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold ${paymentMethod === 'cash' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}
                  >
                    💵 নগদ ক্যাশ
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bkash')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold ${paymentMethod === 'bkash' ? 'bg-pink-600 text-white' : 'bg-slate-100 text-slate-700'}`}
                  >
                    💖 বিকাশ (bKash)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('wallet')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold ${paymentMethod === 'wallet' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}`}
                  >
                    👛 ওয়ালেট (৳{currentUser?.walletBalance || 0})
                  </button>
                </div>
              </div>

              {/* Fare Summary & Request Button */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block">অনুকালিত দূরত্ব ও ভাড়া</span>
                  <div className="flex items-baseline space-x-1 space-x-reverse">
                    <span className="text-2xl font-black text-emerald-700">৳{calculatedFare}</span>
                    <span className="text-xs text-slate-500 font-mono">({distanceKm} কিমি)</span>
                  </div>
                </div>

                <button 
                  onClick={handleBookRide}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-200 transition"
                >
                  ইজিবাইক নিশ্চিত করুন →
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Right Column: Village Interactive Map Simulation & Active Stands */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="bg-white rounded-3xl p-5 shadow-lg border border-slate-200 relative overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2 space-x-reverse">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <span>ইউনিয়ন রুট ও লাইভ ইজিবাইক ট্র্যাকিং ম্যাপ</span>
              </h3>
              <span className="text-xs font-mono bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
                জিপিএস সিগন্যাল: সক্রিয় 📡
              </span>
            </div>

            {/* Interactive Village Map Canvas / SVG visual */}
            <div className="relative w-full h-80 sm:h-96 bg-slate-900 rounded-2xl overflow-hidden shadow-inner p-4 border border-slate-800 flex flex-col justify-between">
              
              {/* Map background grid simulation */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

              {/* Village Route Path Visual */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                <path d="M 50 100 Q 200 50 350 180 T 600 250" fill="none" stroke="#059669" strokeWidth="4" strokeDasharray="6,6" />
                <path d="M 120 280 Q 300 320 480 120" fill="none" stroke="#0284c7" strokeWidth="3" strokeDasharray="4,4" />
              </svg>

              {/* Village Stand Markers */}
              <div className="relative z-10 flex justify-between items-start">
                <div className="bg-slate-800/90 text-white p-2.5 rounded-xl border border-slate-700 text-xs shadow-md">
                  <div className="flex items-center space-x-1.5 space-x-reverse font-bold text-emerald-400">
                    <MapPin className="w-4 h-4" />
                    <span>১নং সোনাকান্দা বাজার মোড়</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">উপস্থিত ইজিবাইক: ৪ টি</p>
                </div>

                <div className="bg-slate-800/90 text-white p-2.5 rounded-xl border border-slate-700 text-xs shadow-md">
                  <div className="flex items-center space-x-1.5 space-x-reverse font-bold text-rose-400">
                    <MapPin className="w-4 h-4" />
                    <span>২নং ধানুকা চৌরাস্তা</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">উপস্থিত ইজিবাইক: ২ টি</p>
                </div>
              </div>

              {/* Animated Easybike Vehicle Icons Moving on Map */}
              <div className="relative z-10 flex items-center justify-around my-auto">
                
                {/* Vehicle 1 */}
                <div className="relative group cursor-pointer animate-bounce duration-1000">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-900 font-bold flex items-center justify-center shadow-lg border-2 border-white">
                    🛺
                  </div>
                  <span className="bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded font-mono block text-center mt-1">
                    ০৭-কুদ্দুস
                  </span>
                </div>

                {/* Vehicle 2 */}
                <div className="relative group cursor-pointer animate-pulse">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white font-bold flex items-center justify-center shadow-lg border-2 border-white">
                    🛺
                  </div>
                  <span className="bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded font-mono block text-center mt-1">
                    ১২-আরিফ
                  </span>
                </div>

              </div>

              {/* Bottom Map Legend */}
              <div className="relative z-10 bg-slate-800/90 backdrop-blur-md p-3 rounded-xl border border-slate-700 text-slate-300 text-xs flex items-center justify-between">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <span className="flex items-center space-x-1 space-x-reverse text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                    <span>ফ্রি গাড়ি</span>
                  </span>
                  <span className="flex items-center space-x-1 space-x-reverse text-amber-400">
                    <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
                    <span>ভাড়ায় ব্যস্ত</span>
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">পীরগঞ্জ ইউনিয়ন অটোস্ট্যান্ড নেটওয়ার্ক</span>
              </div>

            </div>

            {/* Union Stand Fare Guide Table */}
            <div className="mt-4 border-t border-slate-100 pt-3">
              <h4 className="font-bold text-xs text-slate-800 mb-2">অনুমোদিত স্ট্যান্ড ভাড়া তালিকা:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {fares.map(f => (
                  <div key={f.id} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-800">{f.fromStand} ➔ {f.toStand}</span>
                      <span className="text-[10px] text-slate-500 block">{f.distanceKm} কিমি</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-emerald-700 block">একক: ৳{f.baseFareSingle}</span>
                      <span className="text-[10px] text-purple-700">রিজার্ভ: ৳{f.baseFareReserve}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Complaint Modal */}
      {isComplaintOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl relative">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center space-x-2 space-x-reverse">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span>অভিযোগ জমা দিন</span>
            </h3>

            {isComplaintSubmitted ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl text-center">
                আপনার অভিযোগ সফলভাবে জমা হয়েছে। অ্যাডমিন পর্যালোচনা করবে।
              </div>
            ) : (
              <form onSubmit={handleSubmitComplaint} className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">অভিযোগের বিষয়:</label>
                  <input 
                    type="text" 
                    value={complaintTitle}
                    onChange={(e) => setComplaintTitle(e.target.value)}
                    placeholder="যেমন: অতিরিক্ত ভাড়া দাবি বা অশোভন আচরণ"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">বিস্তারিত বিবরণ:</label>
                  <textarea 
                    value={complaintDesc}
                    onChange={(e) => setComplaintDesc(e.target.value)}
                    rows={3}
                    placeholder="ঘটনার সংক্ষিপ্ত বিবরণ লিখুন..."
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
                <div className="flex space-x-2 space-x-reverse pt-2">
                  <button 
                    type="button" 
                    onClick={() => setIsComplaintOpen(false)}
                    className="flex-1 bg-slate-100 text-slate-700 text-xs py-2.5 rounded-xl font-bold"
                  >
                    বাতিল
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 bg-rose-600 text-white text-xs py-2.5 rounded-xl font-bold"
                  >
                    অভিযোগ পাঠান
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Digital Receipt Modal Component */}
      <ReceiptModal 
        ride={selectedReceiptRide} 
        onClose={() => setSelectedReceiptRide(null)} 
      />

    </div>
  );
};
