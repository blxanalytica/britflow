import React from "react";
import { GraduationCap, MapPin, ArrowRight, Star } from "lucide-react";

const universities = [
  { name: "University of Manchester", distance: "2.3 km", rank: "#27 UK", acceptance: "71%" },
  { name: "Manchester Metropolitan", distance: "1.8 km", rank: "#68 UK", acceptance: "82%" },
  { name: "Salford University", distance: "4.1 km", rank: "#94 UK", acceptance: "76%" },
];

const schools = [
  { name: "Manchester Grammar School", rating: "Outstanding", distance: "1.5 km" },
  { name: "Withington Girls' School", rating: "Outstanding", distance: "3.2 km" },
  { name: "St Bede's College", rating: "Good", distance: "2.8 km" },
];

const ofstedRatings = [
  { label: "Outstanding", count: 8, color: "from-green-500 to-emerald-500" },
  { label: "Good", count: 15, color: "from-blue-500 to-cyan-500" },
  { label: "Requires Improvement", count: 3, color: "from-orange-500 to-amber-500" },
];

export default function EducationCluster() {
  const totalSchools = ofstedRatings.reduce((sum, r) => sum + r.count, 0);

  return (
    <div className="space-y-6">
      {/* Universities */}
      <div className="rounded-2xl border border-white/8 p-6"
        style={{
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(24px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Nearby Universities</h3>
          <button className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300">
            View all <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        
        <div className="grid gap-3">
          {universities.map((uni, idx) => (
            <div key={idx} className="flex items-center justify-between px-4 py-3 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{uni.name}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {uni.distance}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-cyan-400 font-semibold">{uni.rank}</p>
                <p className="text-xs text-gray-500">{uni.acceptance} acceptance</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Schools */}
      <div className="rounded-2xl border border-white/8 p-6"
        style={{
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(24px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)",
        }}
      >
        <h3 className="text-lg font-semibold text-white mb-4">Nearby Schools</h3>
        
        {/* Ofsted distribution */}
        <div className="mb-4">
          <p className="text-xs text-gray-400 mb-2">Ofsted Ratings ({totalSchools} schools)</p>
          <div className="flex gap-2">
            {ofstedRatings.map((rating, idx) => (
              <div key={idx} className="flex-1">
                <div className="h-2 rounded-full overflow-hidden bg-white/10">
                  <div 
                    className={`h-full bg-gradient-to-r ${rating.color}`}
                    style={{ width: `${(rating.count / totalSchools) * 100}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-gray-500">{rating.label}</p>
                  <p className="text-xs font-semibold text-white">{rating.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top schools */}
        <div className="space-y-2">
          {schools.map((school, idx) => (
            <div key={idx} className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5">
              <div>
                <p className="text-sm font-medium text-white">{school.name}</p>
                <p className="text-xs text-gray-500">{school.distance}</p>
              </div>
              <span className={`px-2 py-1 rounded-md text-xs font-semibold ${
                school.rating === "Outstanding" 
                  ? "bg-green-500/20 text-green-400" 
                  : "bg-blue-500/20 text-blue-400"
              }`}>
                {school.rating}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}