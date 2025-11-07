import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CloudRain } from "lucide-react";

const cities = [
  { name: "London", rent: "£1,850", commute: "42 min" },
  { name: "Manchester", rent: "£1,200", commute: "28 min" },
  { name: "Birmingham", rent: "£1,100", commute: "32 min" },
  { name: "Edinburgh", rent: "£1,300", commute: "25 min" },
  { name: "Leeds", rent: "£950", commute: "30 min" },
];

const layers = ["Rent", "Safety", "Commute", "Schools"];

export default function LiveMapPreview() {
  const [selectedCity, setSelectedCity] = useState("Manchester");

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-8">
      <div 
        className="rounded-xl border border-white/10 overflow-hidden h-60"
        style={{
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(24px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        <div className="flex h-full">
          {/* Left: Map texture */}
          <div className="w-1/3 relative overflow-hidden border-r border-white/10">
            <div 
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
            
            {/* Glowing edges */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-500/10" />
            
            <div className="relative z-10 p-4">
              <div className="flex flex-wrap gap-2">
                {layers.map((layer, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 text-xs rounded-md bg-white/10 text-white border border-white/20"
                  >
                    {layer}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Center: City chips */}
          <div className="flex-1 flex flex-col justify-center px-6">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Select City
            </h3>
            <div className="flex flex-wrap gap-2">
              {cities.map((city, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCity(city.name)}
                  className={`px-3 py-2 rounded-lg border transition-all ${
                    selectedCity === city.name
                      ? "bg-cyan-500/20 border-cyan-500/50 text-white"
                      : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <div className="text-xs font-medium">{city.name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-gray-500">{city.rent}</span>
                    <span className="text-gray-600">•</span>
                    <span className="text-[10px] text-gray-500">{city.commute}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Stats rail */}
          <div className="w-1/4 border-l border-white/10 p-4 flex flex-col justify-center">
            <div className="space-y-3">
              {/* Disruption sparkline */}
              <div>
                <p className="text-xs text-gray-400 mb-1">Travel Risk</p>
                <div className="flex items-end gap-0.5 h-8">
                  {[2, 4, 3, 5, 4, 6, 3].map((height, idx) => (
                    <div
                      key={idx}
                      className="flex-1 bg-gradient-to-t from-cyan-500/50 to-cyan-500/20 rounded-t"
                      style={{ height: `${height * 10}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Weather risk */}
              <div className="flex items-center gap-2">
                <CloudRain className="w-4 h-4 text-blue-400" />
                <span className="text-xs text-gray-400">Moderate rain</span>
              </div>

              {/* CTA */}
              <button className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
                View details
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}