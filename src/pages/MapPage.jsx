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
    <div className="flex flex-col h-full space-y-6 relative">
      
      {/* Internal Map Tabs */}
      <div className="flex gap-4 border-b border-gray-700 pb-4 z-10">
        <button 
          onClick={() => setActiveTab('highways')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium ${
            activeTab === 'highways' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <Navigation size={18} /> Highways
        </button>
        <button 
          onClick={() => setActiveTab('cities')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium ${
            activeTab === 'cities' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <MapIcon size={18} /> Cities
        </button>
        <button 
          onClick={() => setActiveTab('risk_zones')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium ${
            activeTab === 'risk_zones' ? 'bg-red-600/20 text-red-400 border border-red-500/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <ShieldAlert size={18} /> Risk Zones
        </button>
      </div>

      {/* Map Container Area */}
      <div className="flex-1 bg-gray-900 rounded-xl border border-gray-700 overflow-hidden relative shadow-2xl">
        
        {/* Placeholder Map Background (Later replaced by Mapbox/Leaflet) */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900 via-gray-900 to-black">
           {/* Fake Grid lines to look like a technical map */}
           <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>

        {/* Floating Controls Overlay */}
        <div className="absolute top-4 right-4 bg-gray-800/80 backdrop-blur-md p-3 rounded-lg border border-gray-700 space-y-2 z-10">
          <div className="text-xs font-bold text-gray-400 mb-2 uppercase">Layer Legend</div>
          <div className="flex items-center gap-2 text-sm text-gray-300"><div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div> Critical Risk</div>
          <div className="flex items-center gap-2 text-sm text-gray-300"><div className="w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]"></div> Moderate Risk</div>
          <div className="flex items-center gap-2 text-sm text-gray-300"><div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div> Monitored/Repaired</div>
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
            <div className={`absolute inset-0 rounded-full animate-ping opacity-75 ${
              marker.severity === 'high' ? 'bg-red-500' : marker.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
            }`}></div>
            
            {/* The actual dot */}
            <div className={`relative w-4 h-4 rounded-full border-2 border-gray-900 ${
              marker.severity === 'high' ? 'bg-red-500' : marker.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
            }`}></div>
            
            {/* Hover Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max bg-gray-800 text-xs text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {marker.id}
            </div>
          </div>
        ))}

        {/* Popup Detail Card (Shows when a marker is clicked) */}
        {selectedPothole && (
          <div className="absolute bottom-6 left-6 w-80 bg-gray-900/90 backdrop-blur-lg border border-gray-600 rounded-xl p-5 shadow-2xl z-20 animate-[fadeIn_0.2s_ease-out]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-mono text-blue-400 bg-blue-900/30 px-2 py-1 rounded">ID: {selectedPothole.id}</span>
              </div>
              <button onClick={() => setSelectedPothole(null)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>
            
            <h3 className="font-bold text-lg text-white mb-1 flex items-center gap-2">
              <MapPin size={16} className="text-gray-400" />
              {selectedPothole.location}
            </h3>
            
            <div className="grid grid-cols-2 gap-4 my-4">
              <div className="bg-gray-800 p-2 rounded border border-gray-700">
                <p className="text-xs text-gray-500 uppercase">Severity</p>
                <p className={`font-bold capitalize ${
                  selectedPothole.severity === 'high' ? 'text-red-400' : selectedPothole.severity === 'medium' ? 'text-yellow-400' : 'text-blue-400'
                }`}>{selectedPothole.severity}</p>
              </div>
              <div className="bg-gray-800 p-2 rounded border border-gray-700">
                <p className="text-xs text-gray-500 uppercase">Risk Score</p>
                <p className="font-bold text-white">{selectedPothole.riskScore}/100</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs text-gray-500 uppercase mb-1">Current Status</p>
              <p className="text-sm text-gray-300">{selectedPothole.status}</p>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 rounded transition-colors text-sm">
              View Full Report & Image
            </button>
          </div>
        )}

      </div>
    </div>
  );
}