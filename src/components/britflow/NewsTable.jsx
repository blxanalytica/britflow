import React from "react";
import { ExternalLink, AlertCircle, Info, Zap } from "lucide-react";

const newsData = [
  { date: "Dec 15, 2024", title: "New Skilled Worker Visa Income Threshold", source: "GOV.UK", category: "Visa", impact: "Action" },
  { date: "Dec 12, 2024", title: "NHS Surcharge Increase 2025", source: "Home Office", category: "Policy", impact: "Info" },
  { date: "Dec 10, 2024", title: "Graduate Route Extension Announced", source: "UKVI", category: "Visa", impact: "Info" },
  { date: "Dec 8, 2024", title: "Right to Work Checks: New Guidelines", source: "GOV.UK", category: "Law", impact: "Alert" },
  { date: "Dec 5, 2024", title: "Post-Study Work Visa Requirements Updated", source: "Home Office", category: "Policy", impact: "Action" },
];

const impactConfig = {
  Info: { icon: Info, color: "text-cyan-400", bg: "bg-cyan-500/20" },
  Action: { icon: Zap, color: "text-orange-400", bg: "bg-orange-500/20" },
  Alert: { icon: AlertCircle, color: "text-red-400", bg: "bg-red-500/20" },
};

const categoryColors = {
  Visa: "bg-violet-500/20 text-violet-400",
  Policy: "bg-blue-500/20 text-blue-400",
  Law: "bg-green-500/20 text-green-400",
};

export default function NewsTable() {
  return (
    <div className="rounded-2xl border border-white/8 overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(24px)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)",
      }}
    >
      <div className="px-6 py-4 border-b border-white/8">
        <h3 className="text-lg font-semibold text-white">Immigration News & Laws</h3>
        <p className="text-xs text-gray-500 mt-1">Latest updates from official sources</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-white/5 sticky top-0">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Source</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Impact</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Link</th>
            </tr>
          </thead>
          <tbody>
            {newsData.map((item, idx) => {
              const impactCfg = impactConfig[item.impact];
              return (
                <tr key={idx} className="border-t border-white/5 hover:bg-white/5 transition-all">
                  <td className="px-6 py-4 text-sm text-gray-400">{item.date}</td>
                  <td className="px-6 py-4 text-sm text-white font-medium max-w-md">{item.title}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 rounded-md bg-white/10 text-gray-300">
                      {item.source}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-md font-semibold ${categoryColors[item.category]}`}>
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-md font-semibold w-fit ${impactCfg.bg} ${impactCfg.color}`}>
                      <impactCfg.icon className="w-3 h-3" />
                      {item.impact}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}