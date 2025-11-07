import React from "react";
import { ChevronDown, MoreHorizontal, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "../../utils";

export default function TopBar({ showMiniOrb = false }) {
  const handleLogout = async () => {
    try {
      await base44.auth.logout();
      window.location.href = createPageUrl("Login");
    } catch (error) {
      console.error("Logout failed:", error);
      // Fallback redirect
      window.location.href = createPageUrl("Login");
    }
  };

  return (
    <div className="flex items-center justify-between px-8 py-4 border-b border-white/10">
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
          <span className="text-sm font-medium">AI Assistant</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-400 hover:bg-white/10 transition-all">
          <span className="text-xs font-medium">BritFlow LLM</span>
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Mini orb indicator */}
        {showMiniOrb && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative w-10 h-10"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 blur-md"
            />
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            </div>
          </motion.div>
        )}
        
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-red-500/20 hover:border-red-500/30 hover:text-red-400 transition-all group"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Logout</span>
        </button>
        
        <button className="p-2 rounded-lg hover:bg-white/5 transition-all">
          <MoreHorizontal className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </div>
  );
}