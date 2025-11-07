import React from "react";
import { Home, Briefcase, MapPin, CheckCircle, ArrowRight } from "lucide-react";

const rooms = [
  { title: "Modern 1-Bed, City Centre", price: "£850/mo", distance: "0.5 km", furnished: true, verified: true },
  { title: "Shared House, Northern Quarter", price: "£650/mo", distance: "1.2 km", furnished: true, verified: true },
  { title: "Studio Apartment, Ancoats", price: "£900/mo", distance: "1.8 km", furnished: false, verified: true },
];

const jobs = [
  { title: "Software Engineer", company: "Tech Corp", salary: "£45k-65k", remote: "Hybrid", sponsor: true },
  { title: "Marketing Manager", company: "Digital Agency", salary: "£38k-48k", remote: "Remote", sponsor: false },
  { title: "Data Analyst", company: "Finance Group", salary: "£40k-55k", remote: "Hybrid", sponsor: true },
];

export default function HousingJobs() {
  return (
    <div className="space-y-6">
      {/* Verified Rooms */}
      <div className="rounded-2xl border border-white/8 p-6"
        style={{
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(24px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Verified Rooms to Rent</h3>
          <button className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300">
            View all <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        
        <div className="space-y-3">
          {rooms.map((room, idx) => (
            <div key={idx} className="flex items-center justify-between px-4 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <Home className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{room.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {room.distance}
                    </span>
                    {room.furnished && (
                      <span className="text-xs text-gray-500">• Furnished</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{room.price}</p>
                  {room.verified && (
                    <span className="flex items-center gap-1 text-xs text-green-400">
                      <CheckCircle className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Jobs */}
      <div className="rounded-2xl border border-white/8 p-6"
        style={{
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(24px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Verified Jobs</h3>
          <button className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300">
            View all <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        
        <div className="space-y-3">
          {jobs.map((job, idx) => (
            <div key={idx} className="flex items-center justify-between px-4 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{job.title}</p>
                  <p className="text-xs text-gray-500">{job.company}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{job.remote}</span>
                    {job.sponsor && (
                      <span className="px-2 py-0.5 rounded-md bg-green-500/20 text-green-400 text-xs font-semibold">
                        Sponsor OK
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{job.salary}</p>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-violet-500/20 text-violet-400 hover:bg-violet-500/30 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all">
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}