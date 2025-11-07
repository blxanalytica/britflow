import React from "react";
import { Calendar, Mail, ExternalLink } from "lucide-react";

const projectMetrics = [
  { label: "Project", value: "15%" },
  { label: "Investment", value: "15%" },
  { label: "Planning Balance", value: "70%" },
];

const members = [
  { name: "Richard Joseph", email: "richardjoseph@mail.com", avatar: "R" },
  { name: "Eric Young", email: "ericyoung@mail.com", avatar: "E" },
  { name: "Elvin Bond", email: "elvinb@mail.com", avatar: "E" },
  { name: "Jackson Nori", email: "jnori@mail.com", avatar: "J" },
];

export default function MeetingCard() {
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
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <span>Scheduled meeting</span>
        </div>
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <Calendar className="w-4 h-4" />
          <span>2024.09.24 - 8:40 PM</span>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-white mb-6">
        Logistics Innovators: Website Creation & Subsidiary Development Meetup
      </h3>

      {/* Metrics */}
      <div className="flex gap-3 mb-6">
        {projectMetrics.map((metric, idx) => (
          <div
            key={idx}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              idx === 0
                ? "bg-violet-600 text-white"
                : idx === 1
                ? "bg-cyan-500 text-white"
                : "bg-white/10 text-gray-300"
            }`}
          >
            {metric.label} • {metric.value}
          </div>
        ))}
      </div>

      {/* Expected capital */}
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <p className="text-3xl font-bold text-white">$112,370.00</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Expected capital</p>
        </div>
      </div>

      {/* Members */}
      <div>
        <h4 className="text-sm font-semibold text-white mb-4">Members</h4>
        <div className="space-y-3">
          {members.map((member, idx) => (
            <div key={idx} className="flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-semibold text-sm">
                  {member.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{member.name}</p>
                  <p className="text-xs text-gray-400">{member.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-all">
                  <Mail className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-all">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}