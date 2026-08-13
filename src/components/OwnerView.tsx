import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bike, PlusCircle, Wrench, UserCheck, DollarSign, 
  BatteryCharging, FileText, CheckCircle2, ShieldCheck, Settings
} from 'lucide-react';
import { VehicleType, Vehicle } from '../types';

export const OwnerView: React.FC = () => {
  const { 
    currentUser, 
    vehicles, 
    addVehicle, 
    users, 
    assignDriverToVehicle,
    rides 
  } = useApp();

  // Add Vehicle Form
  const [plateNumber, setPlateNumber] = useState('');
  const [type, setType] = useState<VehicleType>('easybike');
  const [capacity, setCapacity] = useState(5);
  const [modelYear, setModelYear] = useState('২০২৪');

  const [isAddVehicleOpen, setIsAddVehicleOpen] = useState(false);

  // Filter vehicles owned by current user (or all if demo owner)
  const myVehicles = vehicles.filter(v => v.ownerId === currentUser?.id || currentUser?.role === 'owner');

  // Available drivers without assigned vehicle or willing to swap
  const availableDrivers = users.filter(u => u.role === 'driver' && u.status === 'approved');

  const handleAddVehicleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plateNumber.trim() || !currentUser) return;

    addVehicle({
      plateNumber,
      type,
      ownerId: currentUser.id,
      batteryStatus: 100,
      status: 'active',
      capacity,
      modelYear
    });

    setPlateNumber('');
    setIsAddVehicleOpen(false);
    alert('নতুন গাড়ি সফলভাবে আপনার ফ্লিটে যুক্ত হয়েছে!');
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="bg-purple-500/30 text-purple-200 border border-purple-400/30 text-xs font-bold px-3 py-1 rounded-full">
            গাড়ির মালিক প্যানেল (Fleet Owner)
          </span>
          <h1 className="text-2xl font-extrabold mt-2">{currentUser?.name || 'হাজী জহির উদ্দিন'}</h1>
          <p className="text-xs text-purple-200 mt-1">
            আপনার অধীনে রেজিস্টারকৃত ইজিবাইক ও অটোরিকশার হিসাব এবং চালক ব্যবস্থাপনা
          </p>
        </div>

        <button 
          onClick={() => setIsAddVehicleOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-lg shadow-emerald-900/50 flex items-center space-x-2 space-x-reverse transition"
        >
          <PlusCircle className="w-5 h-5" />
          <span>+ নতুন গাড়ি নিবন্ধন করুন</span>
        </button>
      </div>

      {/* Fleet Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold block">মোট গাড়ি সংখ্যা</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{myVehicles.length} টি</div>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 block">সবগুলো নিবন্ধিত</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold block">সক্রিয় চালক</span>
          <div className="text-2xl font-black text-purple-600 mt-1">
            {myVehicles.filter(v => v.driverId).length} জন
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">ডিউটিতে নিয়োজিত</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold block">মালিক জমা মোট আয়</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">৳১,৮৫০</div>
          <span className="text-[10px] text-slate-500 mt-1 block">দৈনিক ফিক্সড জমা</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-400 font-bold block">সার্ভিসিং / চার্জিং খরচ</span>
          <div className="text-2xl font-black text-rose-600 mt-1">৳৩৫০</div>
          <span className="text-[10px] text-slate-500 mt-1 block">গত ৭ দিনের সার্ভিস হিসাব</span>
        </div>
      </div>

      {/* Vehicles List & Driver Assignment */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 space-x-reverse">
            <Bike className="w-5 h-5 text-purple-600" />
            <span>আপনার নিবন্ধিত গাড়ি তালিকা ({myVehicles.length})</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myVehicles.map(veh => {
            const assignedDriver = users.find(u => u.id === veh.driverId);
            return (
              <div key={veh.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 relative">
                
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded border border-purple-200 uppercase">
                      {veh.type === 'easybike' ? 'ইজিবাইক' : veh.type === 'autorickshaw' ? 'অটোরিকশা' : 'টোটো গাড়ি'}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 font-mono mt-1">{veh.plateNumber}</h3>
                    <p className="text-[11px] text-slate-500">মডেল বছর: {veh.modelYear} | আসন: {veh.capacity} জন</p>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${veh.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                    {veh.status === 'active' ? 'সচল' : 'সার্ভিসিং চলছে'}
                  </span>
                </div>

                {/* Battery Status */}
                <div className="bg-white p-2.5 rounded-xl border border-slate-200 text-xs flex items-center justify-between">
                  <span className="text-slate-500 font-bold flex items-center space-x-1 space-x-reverse">
                    <BatteryCharging className="w-4 h-4 text-teal-600" />
                    <span>ব্যাটারি স্বাস্থ্য:</span>
                  </span>
                  <span className="font-extrabold text-teal-600">{veh.batteryStatus}%</span>
                </div>

                {/* Driver Assignment Dropdown */}
                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase">
                    নিয়োজিত চালক নির্বাচন:
                  </label>
                  <select 
                    value={veh.driverId || ''}
                    onChange={(e) => assignDriverToVehicle(veh.id, e.target.value || undefined)}
                    className="w-full text-xs p-2 border border-slate-300 rounded-lg bg-white font-bold"
                  >
                    <option value="">-- চালক নেই (ফাঁকা) --</option>
                    {availableDrivers.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.phone})</option>
                    ))}
                  </select>
                  {assignedDriver && (
                    <p className="text-[10px] text-emerald-700 font-semibold mt-1">
                      বর্তমান চালক: {assignedDriver.name}
                    </p>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Add Vehicle Modal */}
      {isAddVehicleOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl relative space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
              নতুন গাড়ি তথ্য নিবন্ধন
            </h3>

            <form onSubmit={handleAddVehicleSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">নম্বর প্লেট / নিবন্ধন নাম:</label>
                <input 
                  type="text" 
                  value={plateNumber}
                  onChange={(e) => setPlateNumber(e.target.value)}
                  placeholder="যেমন: পীরগঞ্জ-ইজিবাইক-১৫"
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">গাড়ির ধরন:</label>
                  <select 
                    value={type}
                    onChange={(e) => setType(e.target.value as VehicleType)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="easybike">ইজিবাইক</option>
                    <option value="autorickshaw">অটোরিকশা</option>
                    <option value="toto">টোটো গাড়ি</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">সর্বোচ্চ আসন:</label>
                  <input 
                    type="number" 
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">মডেল বছর:</label>
                <input 
                  type="text" 
                  value={modelYear}
                  onChange={(e) => setModelYear(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl"
                  required
                />
              </div>

              <div className="flex space-x-2 space-x-reverse pt-3">
                <button 
                  type="button" 
                  onClick={() => setIsAddVehicleOpen(false)}
                  className="flex-1 bg-slate-100 text-slate-700 text-xs py-3 rounded-xl font-bold"
                >
                  বাতিল
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-emerald-600 text-white text-xs py-3 rounded-xl font-bold"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
