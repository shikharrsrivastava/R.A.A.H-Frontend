import React, { useState } from 'react';
import { Camera, Activity, ScrollText, Crosshair, AlertTriangle } from 'lucide-react';

export default function LiveMonitoringPage() {
  const [activeTab, setActiveTab] = useState('live'); // 'live', 'cameras', 'logs'

  return (
    <div className="flex flex-col h-full space-y-6">
      
      {/* Internal Tabs */}
      <div className="flex gap-4 border-b border-gray-700 pb-4">
        <button 
          onClick={() => setActiveTab('live')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium ${
            activeTab === 'live' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <Activity size={18} /> Live Detection
        </button>
        <button 
          onClick={() => setActiveTab('cameras')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium ${
            activeTab === 'cameras' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <Camera size={18} /> Camera Feeds
        </button>
        <button 
          onClick={() => setActiveTab('logs')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium ${
            activeTab === 'logs' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <ScrollText size={18} /> Detection Logs
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-gray-800/50 rounded-xl border border-gray-700 p-6 shadow-2xl overflow-hidden relative backdrop-blur-sm">
        
        {/* TAB 1: LIVE DETECTION (The AI Scanner) */}
        {activeTab === 'live' && (
          <div className="h-full flex flex-col lg:flex-row gap-6">
            {/* Scanner Component Placeholder */}
            <div className="flex-1 bg-black rounded-lg border border-gray-600 relative overflow-hidden flex items-center justify-center group">
              {/* Fake Scanline Animation */}
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/50 shadow-[0_0_15px_rgba(37,99,235,1)] animate-scan" />
              
              <Crosshair size={48} className="text-gray-600 group-hover:text-blue-500 transition-colors duration-500 opacity-50" />
              <div className="absolute bottom-4 left-4 font-mono text-xs text-green-400">
                AI_SCANNER_ACTIVE // WAITING_FOR_FEED...
              </div>
            </div>

            {/* Sidebar for Recent Logs in Live View */}
            <div className="w-full lg:w-80 flex flex-col gap-4">
              <h3 className="font-bold text-gray-300 border-b border-gray-700 pb-2">Recent Potholes</h3>
              <div className="space-y-3 overflow-y-auto">
                {/* Fake Log Entries */}
                {[1, 2, 3].map((item) => (
                  <div key={item} className="bg-gray-900/50 p-3 rounded border border-red-900/50 border-l-4 border-l-red-500">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-mono text-gray-400">ID: PTH-00{item}</span>
                      <span className="text-xs font-bold text-red-400 bg-red-900/30 px-2 py-0.5 rounded">High Severity</span>
                    </div>
                    <p className="text-sm text-gray-300">NH-30, km {42 + item}</p>
                    <p className="text-xs text-gray-500 mt-1">Confidence: {98 - item}%</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CAMERA FEEDS (Grid) */}
        {activeTab === 'cameras' && (
          <div className="h-full grid grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((cam) => (
              <div key={cam} className="bg-black rounded-lg border border-gray-700 flex flex-col justify-between p-2">
                <div className="flex justify-between text-xs text-gray-500 font-mono mb-2">
                  <span>CAM_0{cam}</span>
                  <span className="text-green-500 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> REC</span>
                </div>
                <div className="flex-1 flex items-center justify-center text-gray-700">NO SIGNAL</div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: DETECTION LOGS (Full Table) */}
        {activeTab === 'logs' && (
          <div className="h-full overflow-y-auto">
            <table className="w-full text-left text-sm text-gray-400">
              <thead className="text-xs text-gray-400 uppercase bg-gray-900/50">
                <tr>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">Anomaly ID</th>
                  <th className="px-4 py-3">Location (Lat/Lng)</th>
                  <th className="px-4 py-3">Severity</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-700 bg-gray-800">
                  <td className="px-4 py-3 font-mono">13:42:01</td>
                  <td className="px-4 py-3">PTH-001</td>
                  <td className="px-4 py-3">21.2514° N, 81.6296° E</td>
                  <td className="px-4 py-3 text-red-400 flex items-center gap-2"><AlertTriangle size={14}/> High</td>
                  <td className="px-4 py-3 text-blue-400 cursor-pointer">View Geo-Tag</td>
                </tr>
                <tr className="border-b border-gray-700 bg-gray-800/50">
                  <td className="px-4 py-3 font-mono">13:38:14</td>
                  <td className="px-4 py-3">CRK-042</td>
                  <td className="px-4 py-3">21.2488° N, 81.6255° E</td>
                  <td className="px-4 py-3 text-yellow-400">Medium</td>
                  <td className="px-4 py-3 text-blue-400 cursor-pointer">View Geo-Tag</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}