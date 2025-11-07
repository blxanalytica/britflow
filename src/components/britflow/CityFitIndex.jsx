import React from "react";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";

const factors = [
  { name: "Rent", value: 30, color: "from-violet-500 to-purple-500" },
  { name: "Commute", value: 20, color: "from-cyan-500 to-blue-500" },
  { name: "Safety", value: 20, color: "from-green-500 to-emerald-500" },
  { name: "Schools", value: 20, color: "from-orange-500 to-amber-500" },
  { name: "Amenities", value: 10, color: "from-pink-500 to-rose-500" },
];

export default function CityFitIndex() {
  const fitScore = 78;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-8">
      <div 
        className="rounded-xl border border-white/10 overflow-hidden p-6"
        style={{
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(24px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Gauge */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-48 h-48">
              {/* Background circle */}
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                />
                {/* Progress circle */}
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="url(#gaugeGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 88}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
                  animate={{ 
                    strokeDashoffset: 2 * Math.PI * 88 * (1 - fitScore / 100) 
                  }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center score */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-5xl font-bold text-white"
                >
                  {fitScore}
                </motion.div>
                <p className="text-xs text-gray-400 mt-1">City Fit Index</p>
              </div>
            </div>
          </div>

          {/* Right: Factor bars */}
          <div className="flex flex-col justify-center">
            <h3 className="text-sm font-semibold text-white mb-4">Weighted Factors</h3>
            <div className="space-y-3">
              {factors.map((factor, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-gray-400">{factor.name}</span>
                    <span className="text-xs text-white font-medium">{factor.value}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${factor.value * 3.3}%` }}
                      transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${factor.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Footer actions */}
            <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/10">
              <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
                Compare to Manchester
                <ChevronDown className="w-3 h-3" />
              </button>
              <span className="text-gray-600">•</span>
              <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
                Change weights
                <ChevronDown className="w-3 h-3" />
              </button>
              <button className="ml-auto flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-all text-xs font-medium">
                Open City Fit
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}