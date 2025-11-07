import React from "react";
import { ChevronDown } from "lucide-react";

const kpiData = [
  { label: "Rent", value: "£1,950", trend: "+5%" },
  { label: "Additional Services", value: "£380", trend: "0%" },
  { label: "Maintenance", value: "£120", trend: "-12%" },
  { label: "Verified Listings", value: "98%", trend: "+2%" },
];

export default function DashboardHeader() {
  return (
    <div className="mb-6">
      {/* Title and controls */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-white">Dashboard Overview</h1>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-sm font-medium">
          Edit Data
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* KPI Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpiData.map((kpi, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-white/10 p-4 hover:shadow-lg transition-all"
            style={{
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(24px)",
            }}
          >
            <p className="text-xs font-medium text-gray-400 mb-1">{kpi.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">{kpi.value}</span>
              <span
                className={`text-xs font-medium ${
                  kpi.trend.startsWith("+")
                    ? "text-green-400"
                    : kpi.trend.startsWith("-")
                    ? "text-red-400"
                    : "text-gray-400"
                }`}
              >
                {kpi.trend}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}