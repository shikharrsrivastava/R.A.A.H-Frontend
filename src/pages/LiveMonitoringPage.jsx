import React, { useState } from 'react';
import { Camera, Activity, ScrollText, Crosshair, AlertTriangle } from 'lucide-react';

export default function LiveMonitoringPage() {
  const [activeTab, setActiveTab] = useState('live'); // 'live', 'cameras', 'logs'

  return (
    <div className="flex flex-col h-full space-y-8 relative z-10 w-full text-gray-100">

      {/* Top Header & Internal Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-6 mb-2">
        <h2 className="text-3xl font-black text-white tracking-[0.1em] uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Live Monitoring</h2>

        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('live')}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all font-bold uppercase tracking-widest text-xs shadow-sm ${activeTab === 'live'
                ? 'bg-blue-900/40 text-cyan-400 border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
          >
            <Activity size={18} className={activeTab === 'live' ? 'animate-pulse drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : ''} /> Live Detection
          </button>
          <button
            onClick={() => setActiveTab('cameras')}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all font-bold uppercase tracking-widest text-xs shadow-sm ${activeTab === 'cameras'
                ? 'bg-blue-900/40 text-cyan-400 border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
          >
            <Camera size={18} className={activeTab === 'cameras' ? 'drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : ''} /> Camera Feeds
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all font-bold uppercase tracking-widest text-xs shadow-sm ${activeTab === 'logs'
                ? 'bg-blue-900/40 text-cyan-400 border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
          >
            <ScrollText size={18} className={activeTab === 'logs' ? 'drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : ''} /> Detection Logs
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 hackathon-glass rounded-3xl p-8 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)] overflow-hidden relative border border-white/5">

        {/* TAB 1: LIVE DETECTION (The AI Scanner) */}
        {activeTab === 'live' && (
          <div className="h-full flex flex-col md:flex-row gap-8">
            {/* Scanner Component */}
            <div className="flex-1 bg-black/60 rounded-2xl border border-cyan-500/30 relative overflow-hidden flex items-center justify-center group shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]">
              {/* Fake Scanline Animation */}
              <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,1)] animate-scan opacity-80" />

              <Crosshair size={64} className="text-gray-600 group-hover:text-cyan-400 transition-colors duration-500 opacity-30 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
              <div className="absolute bottom-6 left-6 font-mono text-sm tracking-[0.2em] font-bold text-emerald-400 bg-black/80 border border-emerald-500/30 px-4 py-2 rounded-lg shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                AI_SCANNER_ACTIVE <span className="animate-pulse">_</span>
              </div>
            </div>

            {/* Sidebar for Recent Logs in Live View */}
            <div className="w-full md:w-96 flex flex-col gap-6">
              <h3 className="font-black text-white uppercase tracking-[0.1em] border-b border-white/10 pb-4 flex items-center gap-3 drop-shadow-md">
                <Activity size={20} className="text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                Live Detections
              </h3>
              <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                {/* Fake Log Entries */}
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="bg-white/5 p-5 rounded-xl border border-white/10 border-l-4 border-l-red-500 shadow-[0_4px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 group">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs font-mono font-bold text-gray-400">ID: PTH-00{item}</span>
                      <span className="text-[10px] font-black text-red-100 bg-red-600/80 px-2.5 py-1 rounded shadow-[0_0_10px_rgba(220,38,38,0.6)] uppercase tracking-widest border border-red-400/50">Critical</span>
                    </div>
                    <p className="text-sm font-bold text-white uppercase tracking-wider">NH-30, km {42 + item}</p>
                    <div className="flex justify-between items-center mt-3">
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                        Conf: {98 - item}%
                      </p>
                      <button className="text-xs font-bold text-cyan-400 uppercase tracking-widest hover:text-cyan-300 transition-colors opacity-0 group-hover:opacity-100">Review &rarr;</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CAMERA FEEDS (Grid) */}
        {activeTab === 'cameras' && (
          <div className="h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((cam) => (
              <div key={cam} className="bg-black/60 rounded-2xl border border-white/10 flex flex-col justify-between p-4 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] overflow-hidden relative group hover:border-cyan-500/50 transition-colors duration-500">
                <div className="flex justify-between text-xs text-cyan-400 font-mono font-bold tracking-[0.2em] mb-2 z-10 bg-black/80 border border-cyan-500/30 px-3 py-1.5 rounded-lg w-fit shadow-[0_0_10px_rgba(34,211,238,0.2)]">
                  <span>CAM_0{cam}</span>
                </div>
                <div className="absolute top-5 right-5 z-10">
                  <span className="text-red-500 flex items-center gap-2 text-xs font-black tracking-widest bg-black/80 px-3 py-1.5 rounded-lg border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.3)]">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)] animate-pulse" /> REC
                  </span>
                </div>
                {/* Fake Static Overlay Filter */}
                <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
                <div className="absolute inset-0 flex items-center justify-center text-gray-700 font-black tracking-[0.5em] text-xl group-hover:text-gray-600 transition-colors duration-700 mx-8 text-center">
                  NO SIGNAL DETECTED
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: DETECTION LOGS (Full Table) */}
        {activeTab === 'logs' && (
          <div className="h-full overflow-y-auto rounded-2xl border border-white/10 bg-black/40 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] custom-scrollbar">
            <table className="w-full text-left text-sm text-gray-300">
              <thead className="text-[10px] text-gray-400 uppercase tracking-[0.2em] bg-white/5 border-b border-white/10 sticky top-0 backdrop-blur-md">
                <tr>
                  <th className="px-6 py-5 font-black">Timestamp</th>
                  <th className="px-6 py-5 font-black">Anomaly ID</th>
                  <th className="px-6 py-5 font-black">Coordinates</th>
                  <th className="px-6 py-5 font-black">Severity</th>
                  <th className="px-6 py-5 font-black text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-transparent">
                <tr className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-5 font-mono font-bold text-gray-500 group-hover:text-gray-300">13:42:01</td>
                  <td className="px-6 py-5 font-bold text-white tracking-widest">PTH-001</td>
                  <td className="px-6 py-5 font-mono text-xs tracking-wider">21.2514° N, 81.6296° E</td>
                  <td className="px-6 py-5">
                    <span className="text-red-400 font-black uppercase tracking-widest text-[10px] flex items-center gap-2 border border-red-500/30 bg-red-500/10 px-3 py-1 rounded w-fit drop-shadow-[0_0_5px_rgba(248,113,113,0.5)]">
                      <AlertTriangle size={12} /> Critical
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right"><button className="text-xs font-bold text-cyan-400 uppercase tracking-widest hover:text-white transition-colors border border-cyan-500/30 px-4 py-2 rounded-lg hover:bg-cyan-500/20 shadow-[0_0_10px_rgba(34,211,238,0.1)]">Review</button></td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-5 font-mono font-bold text-gray-500 group-hover:text-gray-300">13:38:14</td>
                  <td className="px-6 py-5 font-bold text-white tracking-widest">CRK-042</td>
                  <td className="px-6 py-5 font-mono text-xs tracking-wider">21.2488° N, 81.6255° E</td>
                  <td className="px-6 py-5">
                    <span className="text-orange-400 font-black uppercase tracking-widest text-[10px] flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 px-3 py-1 rounded w-fit drop-shadow-[0_0_5px_rgba(251,146,60,0.5)]">
                      <div className="w-2 h-2 rounded-full bg-orange-400 shadow-[0_0_5px_rgba(251,146,60,0.8)]" /> Medium
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right"><button className="text-xs font-bold text-cyan-400 uppercase tracking-widest hover:text-white transition-colors border border-cyan-500/30 px-4 py-2 rounded-lg hover:bg-cyan-500/20 shadow-[0_0_10px_rgba(34,211,238,0.1)]">Review</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}