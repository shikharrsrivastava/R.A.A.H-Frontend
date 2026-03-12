import React from 'react';

export default function DashboardHome() {
  return (
    <div className="grid grid-cols-3 gap-8 relative z-10 w-full h-full">
      <div className="h-36 hackathon-glass rounded-2xl flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] border border-white/40 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <p className="text-gray-600 font-bold text-xs mb-2 uppercase tracking-[0.2em]">Total Scans</p>
        <p className="text-4xl font-black text-gray-800 drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]">12,450</p>
      </div>
      <div className="h-36 hackathon-glass rounded-2xl flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] border border-white/40 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <p className="text-gray-600 font-bold text-xs mb-2 uppercase tracking-[0.2em]">Active Potholes</p>
        <p className="text-4xl font-black text-red-500 drop-shadow-[0_2px_4px_rgba(239,68,68,0.2)]">342</p>
      </div>
      <div className="h-36 hackathon-glass rounded-2xl flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] border border-white/40 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <p className="text-gray-600 font-bold text-xs mb-2 uppercase tracking-[0.2em]">Repairs Pending</p>
        <p className="text-4xl font-black text-emerald-600 drop-shadow-[0_2px_4px_rgba(16,185,129,0.2)]">89</p>
      </div>

      {/* Main Chart Area */}
      <div className="col-span-3 h-[28rem] hackathon-glass rounded-3xl flex items-center justify-center relative overflow-hidden group border border-white/40">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/0 via-cyan-400/20 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-xl"></div>

        {/* Placeholder Chart Grid - Light Version */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

        <div className="flex flex-col items-center z-10">
          <div className="w-16 h-16 rounded-full border-4 border border-t-cyan-500 border-r-blue-600 border-b-purple-600 border-l-transparent animate-spin mb-6 drop-shadow-[0_2px_10px_rgba(34,211,238,0.3)]"></div>
          <p className="text-cyan-700 text-sm font-bold tracking-[0.3em] uppercase animate-pulse drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]">Loading Telemetry Data...</p>
        </div>
      </div>
    </div>
  );
}