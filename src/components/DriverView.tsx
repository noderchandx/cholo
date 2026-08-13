import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bike, Power, MapPin, PhoneCall, CheckCircle2, DollarSign, 
  BatteryCharging, ShieldCheck, QrCode, AlertTriangle, Navigation, Clock, User
} from 'lucide-react';

export const DriverView: React.FC = () => {
  const { 
    currentUser, 
    rides, 
    updateRideStatus, 
    vehicles, 
    walletTransactions,
    topupWallet
  } = useApp();

  const [isOnline, setIsOnline] = useState(true);
  const [showDriverQR, setShowDriverQR] = useState(false);

  // Driver assigned vehicle
  const driverVehicle = vehicles.find(v => v.driverId === currentUser?.id) || vehicles[0];

  // Rides requested nearby
  const pendingRequests = rides.filter(r => r.status === 'requested');

  // Rides currently accepted by this driver
  const myCurrentRide = rides.find(r => r.driverId === currentUser?.id && (r.status === 'accepted' || r.status === 'in_progress'));

  // Driver completed rides history
  const myCompletedRides = rides.filter(r => r.driverId === currentUser?.id && r.status === 'completed');

  const totalEarningsToday = myCompletedRides.reduce((acc, r) => acc + Math.round(r.fareAmount * 0.9), 0);

  const handleAccept = (rideId: string) => {
    if (!currentUser) return;
    updateRideStatus(rideId, 'accepted', currentUser.id);
  };

  const handleStartRide = () => {
    if (myCurrentRide) {
      updateRideStatus(myCurrentRide.id, 'in_progress');
    }
  };

  const handleCompleteRide = () => {
    if (myCurrentRide) {
      updateRideStatus(myCurrentRide.id, 'completed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Top Driver Status Banner */}
      <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4 space-x-reverse">
          <img 
            src={currentUser?.photoUrl || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250'} 
            alt="Driver" 
            className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500 shadow-md"
          />
          <div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <h2 className="text-xl font-extrabold">{currentUser?.name}</h2>
              <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-500/30">
                অফিসিয়াল চালক
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              গাড়ি: <strong className="text-white font-mono">{driverVehicle?.plateNumber || 'পীরগঞ্জ-ইজিবাইক-০৭'}</strong> | ইউনিয়ন: {currentUser?.village}
            </p>
          </div>
        </div>

        {/* Online/Offline Toggle */}
        <div className="flex items-center space-x-4 space-x-reverse bg-slate-800 p-3 rounded-2xl border border-slate-700">
          <div className="text-right">
            <span className="text-xs text-slate-400 block font-bold">ডিউটি স্ট্যাটাস:</span>
            <span className={`text-sm font-extrabold ${isOnline ? 'text-emerald-400' : 'text-slate-400'}`}>
              {isOnline ? 'অনলাইন (ভাড়া নিচ্ছেন)' : 'অফলাইন'}
            </span>
          </div>

          <button 
            onClick={() => setIsOnline(!isOnline)}
            className={`p-3 rounded-2xl transition shadow-lg flex items-center justify-center ${isOnline ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-900/50' : 'bg-slate-700 hover:bg-slate-600 text-slate-300'}`}
          >
            <Power className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Driver Dashboard Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold block">আজকের মোট আয়</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">৳{totalEarningsToday}</div>
          <span className="text-[10px] text-slate-500 mt-1 block">কমিশন কেটে রাখা হয়েছে (১০%)</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold block">সম্পন্ন ট্রিপ সংখ্যা</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{myCompletedRides.length} টি</div>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 block">১০০% সফল ডেলিভারি</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold block">গাড়ির ব্যাটারি চার্জ</span>
          <div className="text-2xl font-black text-teal-600 mt-1 flex items-center space-x-1 space-x-reverse">
            <BatteryCharging className="w-6 h-6 text-teal-600" />
            <span>{driverVehicle?.batteryStatus || 85}%</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">চার্জ স্ট্যাটাস ভালো</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold block">ড্রাইভার ওয়ালেট</span>
          <div className="text-2xl font-black text-purple-600 mt-1">৳{currentUser?.walletBalance || 0}</div>
          <button 
            onClick={() => topupWallet(currentUser?.id || 'u-driver-1', 500, 'bkash')}
            className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 mt-1 inline-block hover:bg-emerald-100"
          >
            + ৫০০ ৳ উইথড্র রিকোয়েস্ট
          </button>
        </div>

      </div>

      {/* Driver Active Ride or Incoming Ride Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Active Ride Management */}
        <div className="lg:col-span-7 space-y-6">
          
          {myCurrentRide ? (
            <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-amber-500 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="w-3 h-3 rounded-full bg-amber-500 animate-ping" />
                  <h3 className="font-extrabold text-slate-900 text-base">
                    {myCurrentRide.status === 'accepted' && 'যাত্রীকে তুলতে রওনা দিন! 🛺'}
                    {myCurrentRide.status === 'in_progress' && 'যাত্রা চলমান রয়েছে... 🚗'}
                  </h3>
                </div>
                <span className="text-xs bg-amber-100 text-amber-900 font-bold px-2.5 py-1 rounded-full">
                  প্যাসেঞ্জার রাইড
                </span>
              </div>

              {/* Passenger Info */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">যাত্রীর বিবরণ</span>
                  <h4 className="text-base font-extrabold text-slate-900">{myCurrentRide.passengerName}</h4>
                  <p className="text-xs text-slate-600">নম্বর: {myCurrentRide.passengerPhone}</p>
                </div>
                <a 
                  href={`tel:${myCurrentRide.passengerPhone}`}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-2xl font-bold text-xs flex items-center space-x-1.5 space-x-reverse shadow-md shadow-emerald-200 transition"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>কল দিন</span>
                </a>
              </div>

              {/* Pickup / Dropoff details */}
              <div className="space-y-2 text-xs">
                <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                  <span className="font-bold text-emerald-900 block">পিকআপ পয়েন্ট:</span>
                  <p className="text-slate-800 font-bold text-sm">{myCurrentRide.pickupStand} ({myCurrentRide.pickupUnion})</p>
                </div>

                <div className="bg-rose-50 p-3 rounded-xl border border-rose-200">
                  <span className="font-bold text-rose-900 block">গন্তব্য পয়েন্ট:</span>
                  <p className="text-slate-800 font-bold text-sm">{myCurrentRide.dropoffStand} ({myCurrentRide.dropoffUnion})</p>
                </div>
              </div>

              {/* Fare & Payment Status */}
              <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">ভাড়া আদায় করতে হবে</span>
                  <span className="text-2xl font-black text-amber-400">৳{myCurrentRide.fareAmount}</span>
                </div>
                <span className="text-xs bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 font-mono">
                  মেথড: {myCurrentRide.paymentMethod}
                </span>
              </div>

              {/* Driver Action Stepper */}
              <div className="space-y-2">
                {myCurrentRide.status === 'accepted' && (
                  <button 
                    onClick={handleStartRide}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-4 rounded-2xl shadow-lg shadow-emerald-200 transition flex items-center justify-center space-x-2 space-x-reverse"
                  >
                    <Navigation className="w-5 h-5" />
                    <span>যাত্রী তোলা হয়েছে (Start Ride)</span>
                  </button>
                )}

                {myCurrentRide.status === 'in_progress' && (
                  <button 
                    onClick={handleCompleteRide}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-extrabold text-sm py-4 rounded-2xl shadow-lg shadow-amber-200 transition flex items-center justify-center space-x-2 space-x-reverse"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    <span>গন্তব্যে পৌঁছেছি ও টাকা পেয়েছি (Complete Ride)</span>
                  </button>
                )}
              </div>

            </div>
          ) : (
            /* Pending Requests List */
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-extrabold text-slate-900 text-base flex items-center space-x-2 space-x-reverse">
                  <Clock className="w-5 h-5 text-amber-600" />
                  <span>নিকটস্থ স্ট্যান্ডের অপেক্ষমাণ রাইডসমূহ ({pendingRequests.length})</span>
                </h3>
                <span className="text-xs text-slate-400 font-mono">লাইভ রাডার</span>
              </div>

              {!isOnline ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <Power className="w-10 h-10 text-slate-400 mx-auto" />
                  <h4 className="font-bold text-slate-800 text-sm">আপনি এখন অফলাইনে রয়েছেন</h4>
                  <p className="text-xs text-slate-500">নতুন রাইড রিকোয়েস্ট দেখতে উপরে অনলাইন বাটন প্রেস করুন।</p>
                </div>
              ) : pendingRequests.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <Bike className="w-10 h-10 text-slate-300 mx-auto animate-bounce" />
                  <h4 className="font-bold text-slate-700 text-sm">কোনো নতুন রাইড রিকোয়েস্ট পাওয়া যায়নি</h4>
                  <p className="text-xs text-slate-500">যাত্রী কল করলেই এখানে নোটিফিকেশন আসবে।</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingRequests.map(req => (
                    <div key={req.id} className="bg-slate-50 hover:bg-amber-50/50 p-4 rounded-2xl border border-slate-200 hover:border-amber-300 transition space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold block uppercase">যাত্রী</span>
                          <h4 className="font-bold text-slate-900 text-sm">{req.passengerName}</h4>
                        </div>
                        <span className="text-base font-black text-emerald-700 bg-white px-3 py-1 rounded-xl border border-slate-200">
                          ৳{req.fareAmount}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-white p-2 rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 block">পিকআপ</span>
                          <span className="font-bold text-slate-800 truncate block">{req.pickupStand}</span>
                        </div>
                        <div className="bg-white p-2 rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 block">গন্তব্য</span>
                          <span className="font-bold text-slate-800 truncate block">{req.dropoffStand}</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => handleAccept(req.id)}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl shadow-md transition"
                      >
                        রাইড গ্রহণ করুন (Accept Ride)
                      </button>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

        </div>

        {/* Right Column: Driver Payment QR Code & Vehicle Inspection */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* QR Code Stand Card */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 text-center space-y-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center justify-center space-x-1.5 space-x-reverse">
              <QrCode className="w-5 h-5 text-emerald-600" />
              <span>চালকের ভেরিফাইড QR পেমেন্ট কোড</span>
            </h3>

            <div className="bg-slate-900 text-white p-6 rounded-2xl max-w-xs mx-auto border-4 border-amber-400 shadow-xl relative">
              <div className="bg-white p-3 rounded-xl">
                <QrCode className="w-36 h-36 text-slate-900 mx-auto" />
              </div>
              <p className="text-xs font-bold mt-3 text-amber-300">{driverVehicle?.plateNumber || 'পীরগঞ্জ-ইজিবাইক-০৭'}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">বিকাশ/নগদ/ওয়ালেট সরাসরি পে করতে স্ক্যান করুন</p>
            </div>

            <p className="text-xs text-slate-500">
              যাত্রীরা এই QR কোড স্ক্যান করে ড্রাইভার ভেরিফিকেশন এবং ডিজিটাল রসিদ দেখতে পারবেন।
            </p>
          </div>

          {/* Vehicle Status details */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-3">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
              বরাদ্দকৃত ইজিবাইকের লাইভ স্টেটাস
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl">
                <span className="text-slate-500">নম্বর প্লেট:</span>
                <span className="font-mono font-bold text-slate-800">{driverVehicle?.plateNumber}</span>
              </div>
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl">
                <span className="text-slate-500">মডেল বছর:</span>
                <span className="font-bold text-slate-800">{driverVehicle?.modelYear}</span>
              </div>
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl">
                <span className="text-slate-500">সর্বোচ্চ আসন ক্ষমতা:</span>
                <span className="font-bold text-slate-800">{driverVehicle?.capacity} জন যাত্রী</span>
              </div>
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl">
                <span className="text-slate-500">ব্যাটারি চার্জ:</span>
                <span className="font-bold text-teal-600">{driverVehicle?.batteryStatus}% (পর্যাপ্ত)</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
