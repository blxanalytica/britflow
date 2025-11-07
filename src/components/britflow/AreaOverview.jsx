import React from "react";
import { MapPin, Shield, Car, GraduationCap, Building } from "lucide-react";
import { motion } from "framer-motion";

const metrics = [
  { label: "Safety", value: "92%", icon: Shield, color: "text-green-400" },
  { label: "Commute", value: "28min", icon: Car, color: "text-cyan-400" },
  { label: "Schools", value: "4.2/5", icon: GraduationCap, color: "text-violet-400" },
  { label: "Amenities", value: "87%", icon: Building, color: "text-orange-400" },
];

export default function AreaOverview() {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="rounded-2xl border border-white/12 p-7 h-full"
      style={{
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(40px)",
        WebkitBackdropFilter: "blur(40px)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
    >
      <div className="flex items-start gap-6">
        {/* Map thumbnail */}
        <div className="relative w-52 h-52 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
          <img
            src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=400&fit=crop"
            alt="Map"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div 
            className="absolute inset-0 opacity-40"
            style={{
              background: "radial-gradient(circle at 60% 40%, rgba(139,92,246,0.3), transparent 70%)",
            }}
          />
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center gap-2 text-white">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-semibold">Manchester City Centre</span>
            </div>
            <p className="text-xs text-gray-300 mt-1">Deansgate, M3 4LZ</p>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-5">Area Overview</h3>
          
          {/* Metric pills */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {metrics.map((metric, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/10"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(20px)",
                }}
              >
                <metric.icon className={`w-5 h-5 ${metric.color}`} />
                <div>
                  <p className="text-xs text-white/60">{metric.label}</p>
                  <p className="text-sm font-semibold text-white">{metric.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick stats */}
          <div className="space-y-2">
            <div 
              className="flex items-center justify-between px-4 py-2.5 rounded-lg"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span className="text-xs text-white/60">Verified listings</span>
              <span className="text-sm font-semibold text-green-400">98%</span>
            </div>
            <div 
              className="flex items-center justify-between px-4 py-2.5 rounded-lg"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span className="text-xs text-white/60">Hospitals within 5km</span>
              <span className="text-sm font-semibold text-cyan-400">6</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}