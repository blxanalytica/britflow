import React from "react";
import { motion } from "framer-motion";
import { MapPin, Shield, Cloud, CheckSquare } from "lucide-react";

const cards = [
  {
    icon: MapPin,
    title: "City Fit",
    description: "Compare cities by rent, commute, safety, schools, lifestyle.",
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    icon: Shield,
    title: "AuthentiScore",
    description: "Run listing fraud checks against public registries.",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    icon: Cloud,
    title: "Sentinel",
    description: "Travel disruption & weather risk for your dates.",
    gradient: "from-orange-500/20 to-red-500/20",
  },
  {
    icon: CheckSquare,
    title: "Onboarding Copilot",
    description: "Checklist for GP, bank, NI, council tax.",
    gradient: "from-green-500/20 to-emerald-500/20",
  },
];

export default function QuickCards() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, idx) => (
          <motion.button
            key={idx}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="relative group text-left p-5 rounded-xl border border-white/10 overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(24px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            {/* Gradient overlay */}
            <div 
              className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
            />

            {/* Border gradient */}
            <div 
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "linear-gradient(90deg, rgba(139,92,246,0.5), rgba(6,182,212,0.5))",
                padding: "1px",
                WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />

            <div className="relative z-10">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mb-3 group-hover:bg-white/20 transition-all">
                <card.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-2">{card.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{card.description}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}