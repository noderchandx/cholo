import React from 'react';
import { RideRequest } from '../types';
import { X, Share2, Printer, CheckCircle2, QrCode, MapPin, Bike, User } from 'lucide-react';

interface ReceiptModalProps {
  ride: RideRequest | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ ride, onClose }) => {
  if (!ride) return null;

  const handleShareWhatsApp = () => {
    const text = `গ্রামীন রাইড রসিদ (#${ride.id}):\nপিকআপ: ${ride.pickupStand}\nগন্তব্য: ${ride.dropoffStand}\nভাড়া: ৳${ride.fareAmount}\nচালক: ${ride.driverName || 'ইজিবাইক চালক'}\nস্ট্যাটাস: ${ride.status === 'completed' ? 'সম্পন্ন' : 'চলমান'}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 relative overflow-hidden my-8">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Receipt Header */}
        <div className="text-center pb-4 border-b border-dashed border-slate-300">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl mx-auto flex items-center justify-center mb-2">
            <Bike className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-900">ডিজিটাল ট্রিপ রসিদ</h2>
          <p className="text-xs text-slate-500">গ্রামীন রাইড সার্ভিস • ইউনিয়ন ইজিবাইক</p>
          <span className="inline-block mt-2 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
            আইডি: #{ride.id}
          </span>
        </div>

        {/* Receipt Body */}
        <div className="py-4 space-y-3 text-xs">
          
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-start space-x-2 space-x-reverse">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-slate-400 font-bold block">পিকআপ পয়েন্ট</span>
                <span className="font-bold text-slate-800">{ride.pickupStand}</span>
                <span className="text-[10px] text-slate-500 block">({ride.pickupVillage}, {ride.pickupUnion})</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-2 flex items-start space-x-2 space-x-reverse">
              <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-slate-400 font-bold block">গন্তব্য পয়েন্ট</span>
                <span className="font-bold text-slate-800">{ride.dropoffStand}</span>
                <span className="text-[10px] text-slate-500 block">({ride.dropoffVillage}, {ride.dropoffUnion})</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-slate-700">
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 block">যাত্রীর নাম</span>
              <span className="font-bold">{ride.passengerName}</span>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 block">চালক</span>
              <span className="font-bold">{ride.driverName || 'বরাদ্দ করা হচ্ছে'}</span>
            </div>
          </div>

          {/* Fare Breakdown */}
          <div className="bg-emerald-50/70 p-3 rounded-2xl border border-emerald-200 space-y-1">
            <div className="flex justify-between text-slate-600">
              <span>দূরত্ব:</span>
              <span className="font-bold">{ride.distanceKm} কিমি</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>বুকিং ধরন:</span>
              <span className="font-bold">{ride.bookingType === 'reserve' ? 'রিজার্ভ ইজিবাইক' : 'একক আসন'}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>পেমেন্ট মেথড:</span>
              <span className="font-bold uppercase">{ride.paymentMethod}</span>
            </div>
            <div className="border-t border-emerald-300 pt-1 flex justify-between text-sm font-extrabold text-emerald-900">
              <span>মোট পরিশোধিত ভাড়া:</span>
              <span className="text-base text-emerald-700">৳{ride.fareAmount}</span>
            </div>
          </div>

          {/* Generated QR Code Simulation */}
          <div className="text-center pt-2">
            <div className="w-28 h-28 mx-auto bg-white p-2 border-2 border-slate-800 rounded-2xl shadow-sm flex items-center justify-center relative">
              <QrCode className="w-24 h-24 text-slate-800" />
            </div>
            <span className="text-[10px] text-slate-400 mt-1 block">অনলাইন যাচাইকরণের জন্য QR কোড স্ক্যান করুন</span>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 space-x-reverse pt-2">
          <button 
            onClick={handleShareWhatsApp}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center space-x-1.5 space-x-reverse shadow-md transition"
          >
            <Share2 className="w-4 h-4" />
            <span>হোয়াটসঅ্যাপে শেয়ার</span>
          </button>
          <button 
            onClick={() => window.print()}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-3 rounded-xl flex items-center justify-center transition"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
