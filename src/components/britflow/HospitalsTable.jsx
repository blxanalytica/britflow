import React from "react";
import { MapPin, Phone, Star, ExternalLink } from "lucide-react";

const hospitalsData = [
  { name: "Manchester Royal Infirmary", distance: "1.2 km", ae: true, rating: 4.3, phone: "+44 161 276 1234" },
  { name: "North Manchester General Hospital", distance: "3.8 km", ae: true, rating: 4.1, phone: "+44 161 624 0420" },
  { name: "Wythenshawe Hospital", distance: "9.5 km", ae: true, rating: 4.5, phone: "+44 161 998 7070" },
  { name: "Ancoats Medical Centre", distance: "0.8 km", ae: false, rating: 4.2, phone: "+44 161 273 5666" },
  { name: "Central Manchester NHS", distance: "2.1 km", ae: false, rating: 4.0, phone: "+44 161 834 3817" },
];

export default function HospitalsTable() {
  return (
    <div className="rounded-2xl border border-white/8 overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(24px)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)",
      }}
    >
      <div className="px-6 py-4 border-b border-white/8">
        <h3 className="text-lg font-semibold text-white">Hospitals & Clinics Nearby (NHS)</h3>
        <p className="text-xs text-gray-500 mt-1">Medical facilities within 10km</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-white/5 sticky top-0">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Distance</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">A&E</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Rating</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Phone</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {hospitalsData.map((hospital, idx) => (
              <tr key={idx} className="border-t border-white/5 hover:bg-white/5 transition-all">
                <td className="px-6 py-4 text-sm text-white font-medium">{hospital.name}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <MapPin className="w-3 h-3" />
                    {hospital.distance}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {hospital.ae ? (
                    <span className="text-xs px-2 py-1 rounded-md bg-red-500/20 text-red-400 font-semibold">
                      Yes
                    </span>
                  ) : (
                    <span className="text-xs px-2 py-1 rounded-md bg-gray-500/20 text-gray-400">
                      No
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-sm text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    {hospital.rating}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <Phone className="w-3 h-3" />
                    {hospital.phone}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      <MapPin className="w-4 h-4" />
                    </button>
                    <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}