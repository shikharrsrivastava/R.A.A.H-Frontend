import React, { useState } from 'react';
import { Map as MapIcon, Navigation, ShieldAlert, X, MapPin } from 'lucide-react';

export default function MapPage() {
  const [activeTab, setActiveTab] = useState('highways'); // 'highways', 'cities', 'risk_zones'
  const [selectedPothole, setSelectedPothole] = useState(null);

  // Mock data for pothole markers to make the UI look alive
  const mockMarkers = [
    { id: 'PTH-092', top: '45%', left: '48%', severity: 'high', location: 'NH-30, Raipur-Bilaspur Stretch', status: 'Unresolved', riskScore: 92 },
    { id: 'PTH-041', top: '52%', left: '55%', severity: 'medium', location: 'Atal Nagar-Nava Raipur Sector 21', status: 'Ticket Filed', riskScore: 65 },
    { id: 'PTH-118', top: '38%', left: '42%', severity: 'high', location: 'NH-53, Durg Bypass', status: 'Unresolved', riskScore: 88 },
    { id: 'PTH-004', top: '60%', left: '50%', severity: 'low', location: 'VIP Road, Raipur', status: 'Repair in Progress', riskScore: 30 },
  ];

  return (
    <div className="flex flex-col h-full space-y-8 relative z-10 w-full text-gray-100">

      {/* Top Header & Internal Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-6 mb-2">
        <h2 className="text-3xl font-black text-white tracking-[0.1em] uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Geospatial Map</h2>

        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('highways')}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all font-bold uppercase tracking-widest text-xs shadow-sm ${activeTab === 'highways'
                ? 'bg-blue-900/40 text-cyan-400 border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
          >
            <Navigation size={18} className={activeTab === 'highways' ? 'drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : ''} /> Highways
          </button>
          <button
            onClick={() => setActiveTab('cities')}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all font-bold uppercase tracking-widest text-xs shadow-sm ${activeTab === 'cities'
                ? 'bg-blue-900/40 text-cyan-400 border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
          >
            <MapIcon size={18} className={activeTab === 'cities' ? 'drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : ''} /> Cities
          </button>
          <button
            onClick={() => setActiveTab('risk_zones')}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all font-bold uppercase tracking-widest text-xs shadow-sm ${activeTab === 'risk_zones'
                ? 'bg-red-900/40 text-red-400 border border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
          >
            <ShieldAlert size={18} className={activeTab === 'risk_zones' ? 'drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse' : ''} /> Risk Zones
          </button>
        </div>
      </div>

      {/* Map Container Area */}
      <div className="flex-1 hackathon-glass rounded-3xl border border-white/5 overflow-hidden relative shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]">

        {/* Placeholder Dark Map Background */}
        <div className="absolute inset-0 bg-black/80">
          {/* Fake Neon Grid lines to look like a technical cyber map */}
          <div className="w-full h-full opacity-20" style={{ backgroundImage: 'linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#000_100%)] opacity-80 pointer-events-none"></div>
        </div>

        {/* Floating Controls Overlay */}
        <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-xl p-5 rounded-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] space-y-4 z-10 w-56">
          <div className="text-[10px] font-black text-gray-400 mb-2 uppercase tracking-[0.2em] border-b border-white/10 pb-2">Layer Legend</div>
          <div className="flex items-center gap-4 text-xs tracking-wider text-white font-bold"><div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-pulse"></div> Critical Risk</div>
          <div className="flex items-center gap-4 text-xs tracking-wider text-white font-bold"><div className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.8)]"></div> Moderate Risk</div>
          <div className="flex items-center gap-4 text-xs tracking-wider text-white font-bold"><div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]"></div> Monitored/Repaired</div>
        </div>

        {/* Render Mock Markers */}
        {mockMarkers.map((marker) => (
          <div
            key={marker.id}
            className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group z-10"
            style={{ top: marker.top, left: marker.left }}
            onClick={() => setSelectedPothole(marker)}
          >
            {/* The pulsing ring */}
            <div className={`absolute inset-0 rounded-full animate-ping opacity-60 ${marker.severity === 'high' ? 'bg-red-500' : marker.severity === 'medium' ? 'bg-orange-500' : 'bg-cyan-400'
              }`}></div>

            {/* The actual dot */}
            <div className={`relative w-6 h-6 rounded-full border-[3px] border-white shadow-[0_0_15px_rgba(0,0,0,0.5)] ${marker.severity === 'high' ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,1)]' : marker.severity === 'medium' ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,1)]' : 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)]'
              }`}></div>

            {/* Hover Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max bg-black/90 border border-white/10 text-[10px] font-mono tracking-widest text-cyan-400 px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-[0_0_15px_rgba(34,211,238,0.3)]">
              {marker.id}
            </div>
          </div>
        ))}

        {/* Popup Detail Card (Shows when a marker is clicked) */}
        {selectedPothole && (
          <div className="absolute bottom-8 left-8 w-80 bg-black/80 backdrop-blur-3xl border border-white/10 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-20 animate-[fadeIn_0.2s_ease-out]">
            <div className="flex justify-between items-start mb-5 border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest font-black text-cyan-400 bg-cyan-900/40 border border-cyan-500/50 px-3 py-1.5 rounded-lg shadow-[0_0_10px_rgba(34,211,238,0.2)]">ID: {selectedPothole.id}</span>
              </div>
              <button onClick={() => setSelectedPothole(null)} className="text-gray-400 hover:text-white transition-colors hover:bg-white/10 p-1.5 rounded-full">
                <X size={18} />
              </button>
            </div>

            <h3 className="font-bold text-lg text-white mb-6 leading-snug flex items-start gap-3 drop-shadow-md">
              <MapPin size={24} className="text-cyan-400 shrink-0 mt-0.5" />
              {selectedPothole.location}
            </h3>

            <div className="grid grid-cols-2 gap-4 my-6">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 shadow-inner">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Severity</p>
                <p className={`font-black uppercase tracking-wider text-sm ${selectedPothole.severity === 'high' ? 'text-red-400 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]' : selectedPothole.severity === 'medium' ? 'text-orange-400 drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]' : 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]'
                  }`}>{selectedPothole.severity}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 shadow-inner">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Risk Score</p>
                <p className="font-black text-white text-lg drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{selectedPothole.riskScore}<span className="text-sm font-bold text-gray-500">/100</span></p>
              </div>
            </div>

            <div className="mb-6 bg-white/5 p-4 rounded-xl border border-white/5">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Current Status</p>
              <p className="text-sm font-bold text-white uppercase tracking-wider">{selectedPothole.status}</p>
            </div>

            <button className="w-full bg-blue-600/80 hover:bg-blue-600 border border-blue-400/50 shadow-[0_0_15px_rgba(59,130,246,0.4)] text-white font-bold tracking-widest uppercase text-xs py-3.5 rounded-xl transition-all hover:shadow-[0_0_25px_rgba(34,211,238,0.6)]">
              View Intel Report
            </button>
          </div>
        )}

      </div>
    </div>
  );
}