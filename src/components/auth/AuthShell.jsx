
import React from "react";
import { motion } from "framer-motion";

export default function AuthShell({ children, visualContent, theme = "blue" }) {
  const bgGradient = theme === "blue" 
    ? "from-blue-900/20 via-indigo-900/10 to-slate-900/20"
    : "from-red-900/20 via-orange-900/10 to-slate-900/20";

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8"
      style={{
        background: `
          radial-gradient(1000px 600px at 50% -10%, rgba(139,92,246,0.10), transparent 70%),
          linear-gradient(180deg, #0E0E10, #121318 60%, #0B0C10)
        `,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[1280px] rounded-[32px] overflow-hidden"
        style={{
          background: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 12px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)",
        }}
      >
        <div className="grid lg:grid-cols-[45%_55%] min-h-[680px]">
          {/* Left Visual Panel */}
          <div className="relative overflow-hidden bg-slate-900 lg:rounded-l-[32px] hidden lg:block">
            {/* BritFlow Logo Glyph */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/690d693d932785b1227fc1c8/376a740ca_britflow_logo.png"
                alt="BritFlow"
                className="h-12 w-auto opacity-90"
              />
            </div>

            {/* Visual Content */}
            <div className="relative h-full">
              {visualContent}
              
              {/* Bottom gradient vignette */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
              
              {/* Inner stroke */}
              <div 
                className="absolute inset-0 rounded-l-[32px] pointer-events-none"
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              />
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="bg-white lg:rounded-r-[32px] p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            {children}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
