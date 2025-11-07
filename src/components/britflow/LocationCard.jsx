import React from "react";
import { MapPin, Users, Home, Car, Shield, Calendar } from "lucide-react";

const locationStats = [
  { icon: Users, value: "4", label: "Residents" },
  { icon: Home, value: "4", label: "Rooms" },
  { icon: Car, value: "PC", label: "Parking" },
  { icon: Car, value: "3", label: "Spaces" },
];

export default function LocationCard() {
  return (
    <div className="bg-gradient-to-br from-violet-600 to-violet-700 rounded-2xl overflow-hidden shadow-lg border border-white/10">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5 text-violet-200" />
            <span className="text-sm font-medium text-violet-100">Apartment</span>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all">
              <MapPin className="w-4 h-4 text-white" />
            </button>
            <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all">
              <Shield className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-white mb-1">Manchester City Centre</h2>
        <p className="text-sm text-violet-100">Deansgate, Manchester M3 4LZ</p>
      </div>

      {/* Image */}
      <div className="relative h-48 mx-6 mb-6 rounded-xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop"
          alt="Property"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Stats grid */}
      <div className="px-6 pb-4">
        <div className="grid grid-cols-4 gap-3 mb-4">
          {locationStats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mb-1">
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-semibold text-white">{stat.value}</span>
              <span className="text-xs text-violet-100">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Date and amount */}
      <div className="px-6 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-violet-100">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">20.09 - 26.09</span>
        </div>
        <div className="text-right">
          <p className="text-xs text-violet-100 mb-1">Amount</p>
          <p className="text-2xl font-bold text-white">£7,850.00</p>
        </div>
      </div>

      {/* Contact section */}
      <div className="px-6 pb-6 pt-4 border-t border-white/10">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-violet-100 mb-1">Security</p>
            <p className="text-sm font-medium text-white">Louie Hodges</p>
            <p className="text-xs text-violet-200">+971 5 927 6701</p>
          </div>
          <div>
            <p className="text-xs text-violet-100 mb-1">Maintenance</p>
            <p className="text-sm font-medium text-white">Haris Bowman</p>
            <p className="text-xs text-violet-200">+971 5 927 4308</p>
          </div>
        </div>
      </div>

      {/* Action button */}
      <div className="px-6 pb-6">
        <button className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-all border border-white/20">
          View City Details →
        </button>
      </div>
    </div>
  );
}