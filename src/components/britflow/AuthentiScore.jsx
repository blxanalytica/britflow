import React from "react";
import { MoreHorizontal, ExternalLink, CheckCircle, Clock, AlertTriangle } from "lucide-react";

const verifications = [
  {
    type: "Corporate meeting",
    amount: "$800.00",
    date: "Sep 22, 2024",
    id: "#869-333",
    status: "Successfully",
  },
  {
    type: "Rent a car to New York",
    amount: "$2,124.00",
    date: "Sep 28, 2024",
    id: "#673-089",
    status: "Pending",
  },
  {
    type: "Buying plane tickets",
    amount: "$4,500.00",
    date: "Aug 12, 2024",
    id: "#422-758",
    status: "In Progress",
  },
  {
    type: "Hotel Booking",
    amount: "$7,850.00",
    date: "May 28, 2024",
    id: "#433-024",
    status: "Successfully",
  },
];

const statusConfig = {
  Successfully: { bg: "bg-green-500/20", text: "text-green-400", icon: CheckCircle },
  Pending: { bg: "bg-purple-500/20", text: "text-purple-400", icon: Clock },
  "In Progress": { bg: "bg-blue-500/20", text: "text-blue-400", icon: Clock },
};

export default function AuthentiScore() {
  return (
    <div className="rounded-2xl border border-white/10 p-6"
      style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(24px)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">Invoices</h3>
          <p className="text-sm text-gray-400">Last Orders</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-medium text-gray-300 transition-all">
            All Invoices
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <button className="px-3 py-2 rounded-lg hover:bg-white/5 text-cyan-400 transition-all text-sm">
            View All →
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="space-y-3">
        {verifications.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all group"
          >
            {/* Avatar and info */}
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-semibold text-sm">
                {item.type.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{item.type}</p>
              </div>
            </div>

            {/* Amount */}
            <div className="text-right mx-4">
              <p className="text-sm font-semibold text-white">{item.amount}</p>
            </div>

            {/* Date */}
            <div className="text-right mx-4 min-w-[100px]">
              <p className="text-sm text-gray-400">{item.date}</p>
            </div>

            {/* ID */}
            <div className="text-right mx-4 min-w-[80px]">
              <p className="text-sm text-gray-500">{item.id}</p>
            </div>

            {/* Status */}
            <div className="mx-4 min-w-[120px]">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${
                  statusConfig[item.status].bg
                } ${statusConfig[item.status].text}`}
              >
                {item.status}
              </span>
            </div>

            {/* Actions */}
            <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-all opacity-0 group-hover:opacity-100">
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer stat */}
      <div className="mt-6 pt-6 border-t border-white/10">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Total verified this week</p>
          <p className="text-sm font-semibold text-green-400">92% success rate</p>
        </div>
      </div>
    </div>
  );
}