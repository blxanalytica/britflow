import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function KpiCard({ label, value, subtitle, trend, sparklineData = [] }) {
  const isPositive = trend >= 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="group rounded-2xl border border-white/12 p-6 transition-all duration-200"
      style={{
        background: `
          radial-gradient(circle at 100% 0%, ${isPositive ? 'rgba(34,197,94,0.03)' : 'rgba(239,68,68,0.03)'}, transparent 60%),
          rgba(255,255,255,0.06)
        `,
        backdropFilter: "blur(40px)",
        WebkitBackdropFilter: "blur(40px)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-medium text-white/60 uppercase tracking-wider mb-2">{label}</p>
          <h3 className="text-3xl font-bold text-white">{value}</h3>
          <p className="text-xs text-white/50 mt-1">{subtitle}</p>
        </div>
        
        {/* Sparkline */}
        <div className="w-24 h-12">
          <svg viewBox="0 0 100 40" className="w-full h-full">
            <defs>
              <linearGradient id={`sparkGradient-${label}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={isPositive ? "#22C55E" : "#EF4444"} stopOpacity="0.3" />
                <stop offset="100%" stopColor={isPositive ? "#22C55E" : "#EF4444"} stopOpacity="1" />
              </linearGradient>
            </defs>
            <motion.polyline
              points={sparklineData.map((val, i) => 
                `${(i / (sparklineData.length - 1)) * 100},${40 - (val * 30)}`
              ).join(' ')}
              fill="none"
              stroke={`url(#sparkGradient-${label})`}
              strokeWidth="2.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </svg>
        </div>
      </div>

      {/* Trend indicator */}
      <div className="flex items-center gap-2">
        <span 
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${
            isPositive ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
          }`}
          style={{
            boxShadow: isPositive 
              ? "0 0 12px rgba(34,197,94,0.2)" 
              : "0 0 12px rgba(239,68,68,0.2)",
          }}
        >
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(trend)}%
        </span>
      </div>
    </motion.div>
  );
}