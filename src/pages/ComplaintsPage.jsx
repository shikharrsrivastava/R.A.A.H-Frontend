import React, { useState } from 'react';
import { FileText, Wrench, CheckCircle, MapPin, AlertCircle, Clock } from 'lucide-react';

export default function ComplaintsPage() {
  const [activeTab, setActiveTab] = useState('filed'); // 'filed', 'pending', 'resolved'

  // Mock data showing the lifecycle of complaints
  const complaints = [
    { id: 'CMP-2026-089', location: 'NH-30, km 42', severity: 'High', date: '2026-03-12', status: 'filed', agency: 'NHAI' },
    { id: 'CMP-2026-090', location: 'Ring Road 1', severity: 'Medium', date: '2026-03-12', status: 'filed', agency: 'PWD Chhattisgarh' },
    { id: 'CMP-2026-075', location: 'GE Road, Raipur', severity: 'Critical', date: '2026-03-10', status: 'pending', agency: 'PWD Chhattisgarh' },
    { id: 'CMP-2026-077', location: 'NH-53 Bypass', severity: 'Medium', date: '2026-03-11', status: 'pending', agency: 'NHAI' },
    { id: 'CMP-2026-042', location: 'VIP Road', severity: 'High', date: '2026-03-05', status: 'resolved', agency: 'Municipal Corp' },
  ];

  // Filter complaints based on the active tab
  const filteredComplaints = complaints.filter(c => c.status === activeTab);

  return (
    <div className="flex flex-col h-full space-y-8 relative z-10 w-full text-gray-100">

      {/* Header & Internal Tabs */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 border-b border-white/10 pb-6 mb-2">
        <div>
          <h2 className="text-3xl font-black text-white tracking-[0.1em] uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Repair Network</h2>
          <p className="text-cyan-400 font-bold uppercase tracking-[0.2em] text-xs mt-2 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">Automated Dispatch & Verification</p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('filed')}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg font-bold transition-all uppercase tracking-widest text-xs shadow-sm ${activeTab === 'filed'
                ? 'bg-blue-900/40 text-cyan-400 border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
          >
            <FileText size={18} className={activeTab === 'filed' ? 'drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : ''} /> Active Tickets
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg font-bold transition-all uppercase tracking-widest text-xs shadow-sm ${activeTab === 'pending'
                ? 'bg-orange-900/40 text-orange-400 border border-orange-500/50 shadow-[0_0_15px_rgba(249,115,22,0.3)]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
          >
            <Wrench size={18} className={activeTab === 'pending' ? 'drop-shadow-[0_0_8px_rgba(249,115,22,0.8)] animate-pulse' : ''} /> Pending Repairs
          </button>
          <button
            onClick={() => setActiveTab('resolved')}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg font-bold transition-all uppercase tracking-widest text-xs shadow-sm ${activeTab === 'resolved'
                ? 'bg-emerald-900/40 text-emerald-400 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
          >
            <CheckCircle size={18} className={activeTab === 'resolved' ? 'drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]' : ''} /> Resolved Iterations
          </button>
        </div>
      </div>

      {/* Complaints List */}
      <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
        {filteredComplaints.length === 0 ? (
          <div className="flex items-center justify-center h-48 hackathon-glass border border-dashed border-white/20 rounded-3xl">
            <p className="text-gray-500 font-bold uppercase tracking-widest">No active protocols in this quadrant.</p>
          </div>
        ) : (
          filteredComplaints.map((complaint) => (
            <div key={complaint.id} className="hackathon-glass rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] border border-white/5 relative overflow-hidden group">

              {/* Subtle hover gradient */}
              <div className="absolute top-0 left-0 w-1 h-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_15px_rgba(34,211,238,1)]"></div>

              {/* Left Side: ID & Location */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-black text-white tracking-[0.2em] bg-white/10 px-4 py-2 rounded-lg border border-white/20 shadow-inner">
                    {complaint.id}
                  </span>
                  <span className={`text-[10px] font-black px-3 py-1.5 rounded uppercase tracking-[0.2em] border shadow-[0_0_10px_rgba(0,0,0,0.5)] ${complaint.severity === 'Critical' ? 'bg-red-500/20 text-red-400 border-red-500/50 drop-shadow-[0_0_5px_rgba(248,113,113,0.8)]' :
                      complaint.severity === 'High' ? 'bg-orange-500/20 text-orange-400 border-orange-500/50 drop-shadow-[0_0_5px_rgba(251,146,60,0.8)]' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50 drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]'
                    }`}>
                    {complaint.severity}
                  </span>
                </div>
                <h3 className="text-white font-black text-xl flex items-center gap-3 drop-shadow-md tracking-wide">
                  <MapPin size={22} className="text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                  {complaint.location}
                </h3>
              </div>

              {/* Middle Side: Dates & Agency */}
              <div className="flex flex-col gap-3 text-xs text-gray-300 font-bold uppercase tracking-wider">
                <div className="flex items-center gap-3 bg-black/40 px-4 py-2.5 rounded-lg border border-white/10 w-fit shadow-inner">
                  <Clock size={16} className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]" />
                  <span className="text-gray-500">INIT:</span> {complaint.date}
                </div>
                <div className="flex items-center gap-3 bg-black/40 px-4 py-2.5 rounded-lg border border-white/10 w-fit shadow-inner">
                  <AlertCircle size={16} className="text-red-400 drop-shadow-[0_0_5px_rgba(248,113,113,0.8)]" />
                  <span className="text-gray-500">AGENCY:</span> <span className="text-white font-black group-hover:text-cyan-100 transition-colors drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">{complaint.agency}</span>
                </div>
              </div>

              {/* Right Side: Actions */}
              <div className="flex items-center gap-4">
                <button className="bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white font-bold uppercase tracking-widest text-[10px] border border-white/20 shadow-sm px-6 py-3.5 rounded-xl transition-all">
                  Access API Logs
                </button>
                {activeTab === 'pending' && (
                  <button className="bg-cyan-600/80 hover:bg-cyan-500 border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.4)] text-white font-black tracking-[0.2em] uppercase px-6 py-3.5 rounded-xl text-[10px] transition-all transform hover:scale-105 hover:shadow-[0_0_25px_rgba(34,211,238,0.7)]">
                    Trigger Re-scan
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}