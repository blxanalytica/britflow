import React from "react";
import { CheckCircle, Clock, AlertCircle, ChevronRight } from "lucide-react";

const financialServices = [
  { name: "Barclays UK", status: "Verified", lastChecked: "2 hours ago" },
  { name: "Wise Transfer", status: "Verified", lastChecked: "1 day ago" },
  { name: "Revolut", status: "Pending", lastChecked: "3 days ago" },
  { name: "Western Union", status: "Verified", lastChecked: "1 week ago" },
];

const tasks = [
  { name: "GP Registration", completed: true },
  { name: "Bank Account Setup", completed: true },
  { name: "National Insurance Number", completed: false },
  { name: "Council Tax Registration", completed: false },
  { name: "Proof of Address", completed: true },
  { name: "Mobile Plan", completed: false },
];

const statusConfig = {
  Verified: { icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/20" },
  Pending: { icon: Clock, color: "text-yellow-400", bg: "bg-yellow-500/20" },
  Flagged: { icon: AlertCircle, color: "text-red-400", bg: "bg-red-500/20" },
};

export default function VerifyAndTasks() {
  const completedCount = tasks.filter(t => t.completed).length;
  const progress = (completedCount / tasks.length) * 100;

  return (
    <div className="rounded-2xl border border-white/8 p-6 h-full"
      style={{
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(24px)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)",
      }}
    >
      {/* Financial Services */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4">Verified Financial Services</h3>
        <div className="space-y-2">
          {financialServices.map((service, idx) => {
            const config = statusConfig[service.status];
            return (
              <div key={idx} className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all group">
                <div className="flex items-center gap-3">
                  <config.icon className={`w-4 h-4 ${config.color}`} />
                  <div>
                    <p className="text-sm font-medium text-white">{service.name}</p>
                    <p className="text-xs text-gray-500">{service.lastChecked}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-md text-xs font-semibold ${config.bg} ${config.color}`}>
                  {service.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Onboarding Checklist */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Onboarding Progress</h3>
          <span className="text-sm font-semibold text-cyan-400">{completedCount}/{tasks.length}</span>
        </div>
        
        {/* Progress bar */}
        <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-4">
          <div 
            className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="space-y-2">
          {tasks.map((task, idx) => (
            <div key={idx} className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5">
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  task.completed 
                    ? "border-green-500 bg-green-500/20" 
                    : "border-gray-600"
                }`}>
                  {task.completed && <CheckCircle className="w-3 h-3 text-green-400" />}
                </div>
                <span className={`text-sm ${task.completed ? "text-gray-400 line-through" : "text-white"}`}>
                  {task.name}
                </span>
              </div>
              {!task.completed && (
                <ChevronRight className="w-4 h-4 text-gray-500" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}