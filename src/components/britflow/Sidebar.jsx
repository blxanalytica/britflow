
import React, { useState } from "react";
import { Home, FileText, Compass, Clock, Wallet, Search, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "../../utils";

const navigationItems = [
  { icon: Home, label: "Home", active: true },
  { icon: FileText, label: "Templates" },
  { icon: Compass, label: "Explore" },
  { icon: Clock, label: "History" },
  { icon: Wallet, label: "Wallet" },
];

const plannerItems = [
  { section: "Today", items: ["Open tasks", "Documents to verify"] },
  { section: "This week", items: ["Research Manchester areas", "Schedule viewing trips"] },
];

export default function Sidebar() {
  const [searchValue, setSearchValue] = useState("");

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
    <div className="w-64 h-screen border-r border-white/10 bg-black/40 backdrop-blur-xl flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/690d693d932785b1227fc1c8/376a740ca_britflow_logo.png"
            alt="BritFlow"
            className="h-10 w-auto"
          />
        </div>
      </div>

      {/* Search */}
      <div className="px-4 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search chats"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:bg-white/10 focus:border-cyan-500/50"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-3 flex-1 overflow-y-auto">
        {navigationItems.map((item, idx) => (
          <button
            key={idx}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-all ${
              item.active
                ? "bg-white/10 text-white"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <item.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}

        {/* Planner Sections */}
        <div className="mt-8 space-y-6">
          {plannerItems.map((section, idx) => (
            <div key={idx}>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
                {section.section}
              </h3>
              {section.items.map((item, itemIdx) => (
                <button
                  key={itemIdx}
                  className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                >
                  {item}
                </button>
              ))}
            </div>
          ))}
        </div>
      </nav>

      {/* Logout Button at bottom */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all group"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
