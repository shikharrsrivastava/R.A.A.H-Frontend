import React from 'react';
import { TrendingUp, Activity, AlertTriangle, CheckCircle, Clock, Map } from 'lucide-react';

export default function AnalyticsPage() {
  // Mock data for the "Potholes per Highway" bar chart
  const highwayData = [
    { name: 'NH-30', count: 142, percentage: '85%' },
    { name: 'NH-53', count: 98, percentage: '60%' },
    { name: 'VIP Road', count: 45, percentage: '30%' },
    { name: 'GE Road', count: 76, percentage: '50%' },
    { name: 'Ring Road 1', count: 110, percentage: '70%' },
  ];

  return (
    <div className="flex flex-col h-full space-y-6 overflow-y-auto pb-8">
      
      {/* Top Header & Core Metrics */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-4">System Analytics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Road Health Index */}
          <div className="bg-gray-800 border border-gray-700 p-5 rounded-xl shadow-lg relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 text-blue-500/10 group-hover:text-blue-500/20 transition-colors"><Activity size={100} /></div>
            <p className="text-gray-400 text-sm font-medium mb-1">Road Health Index</p>
            <p className="text-3xl font-bold text-white">68<span className="text-sm text-gray-500 font-normal">/100</span></p>
            <p className="text-xs text-red-400 mt-2 flex items-center gap-1"><TrendingUp size={12} className="rotate-180"/> -2.4% this month</p>
          </div>

          {/* Card 2: Detection Stats */}
          <div className="bg-gray-800 border border-gray-700 p-5 rounded-xl shadow-lg relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 text-red-500/10 group-hover:text-red-500/20 transition-colors"><AlertTriangle size={100} /></div>
            <p className="text-gray-400 text-sm font-medium mb-1">Total Detections</p>
            <p className="text-3xl font-bold text-white">1,248</p>
            <p className="text-xs text-red-400 mt-2 flex items-center gap-1"><TrendingUp size={12} /> +14% this week</p>
          </div>

          {/* Card 3: Repair Rate */}
          <div className="bg-gray-800 border border-gray-700 p-5 rounded-xl shadow-lg relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 text-green-500/10 group-hover:text-green-500/20 transition-colors"><CheckCircle size={100} /></div>
            <p className="text-gray-400 text-sm font-medium mb-1">Overall Repair Rate</p>
            <p className="text-3xl font-bold text-white">42<span className="text-sm text-gray-500 font-normal">%</span></p>
            <div className="w-full bg-gray-700 rounded-full h-1.5 mt-3">
              <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '42%' }}></div>
            </div>
          </div>

          {/* Card 4: Avg Resolution Time */}
          <div className="bg-gray-800 border border-gray-700 p-5 rounded-xl shadow-lg relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 text-yellow-500/10 group-hover:text-yellow-500/20 transition-colors"><Clock size={100} /></div>
            <p className="text-gray-400 text-sm font-medium mb-1">Avg Resolution Time</p>
            <p className="text-3xl font-bold text-white">14.2<span className="text-sm text-gray-500 font-normal"> Days</span></p>
            <p className="text-xs text-green-400 mt-2 flex items-center gap-1"><TrendingUp size={12} className="rotate-180" /> -1.5 days improvement</p>
          </div>
        </div>
      </div>

      {/* Middle Section: Heatmap & Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Pothole Density Heatmap (Placeholder) */}
        <div className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-5 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-300 flex items-center gap-2"><Map size={18} className="text-blue-400"/> Pothole Density Heatmap</h3>
            <button className="text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-gray-300 transition-colors">Export</button>
          </div>
          <div className="flex-1 bg-gray-900 rounded-lg border border-gray-700 relative overflow-hidden flex items-center justify-center min-h-[300px]">
            {/* Fake Heatmap Visual */}
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900 via-gray-900 to-black"></div>
            <div className="absolute top-1/4 left-1/3 w-32 h-32 bg-red-500 rounded-full mix-blend-screen filter blur-[50px] opacity-60"></div>
            <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-yellow-500 rounded-full mix-blend-screen filter blur-[60px] opacity-40"></div>
            <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-red-600 rounded-full mix-blend-screen filter blur-[40px] opacity-70"></div>
            
            <p className="z-10 text-gray-500 font-mono text-sm border border-gray-700 bg-gray-900/80 px-4 py-2 rounded">GEOSPATIAL_HEATMAP_RENDER_READY</p>
          </div>
        </div>

        {/* Potholes Per Highway (CSS Bar Chart) */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-5">
          <h3 className="font-bold text-gray-300 mb-6">Potholes per Highway</h3>
          <div className="space-y-5">
            {highwayData.map((data, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400 font-medium">{data.name}</span>
                  <span className="text-white font-mono">{data.count}</span>
                </div>
                <div className="w-full bg-gray-900 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${index === 0 ? 'bg-red-500' : index === 1 ? 'bg-orange-500' : index === 2 ? 'bg-green-500' : 'bg-blue-500'}`} 
                    style={{ width: data.percentage }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Risk Zones List */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-5">
        <h3 className="font-bold text-gray-300 mb-4 flex items-center gap-2">
          <AlertTriangle size={18} className="text-red-400"/> Accident Risk Zones (High Priority)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="text-xs uppercase bg-gray-900 border-b border-gray-700">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Zone Segment</th>
                <th className="px-4 py-3">Density Rating</th>
                <th className="px-4 py-3">Est. Traffic Impact</th>
                <th className="px-4 py-3 rounded-tr-lg">Recommended Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-200">NH-30 Km 42-45</td>
                <td className="px-4 py-3 text-red-400 font-bold">CRITICAL (9.4/10)</td>
                <td className="px-4 py-3">High (Heavy Motor Vehicles)</td>
                <td className="px-4 py-3 text-blue-400 cursor-pointer hover:underline">Dispatch Emergency Patching</td>
              </tr>
              <tr className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-200">Ring Road 1 - Tatibandh</td>
                <td className="px-4 py-3 text-orange-400 font-bold">SEVERE (7.8/10)</td>
                <td className="px-4 py-3">Very High (City Commute)</td>
                <td className="px-4 py-3 text-blue-400 cursor-pointer hover:underline">Schedule Night Repair</td>
              </tr>
              <tr className="hover:bg-gray-700/50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-200">NH-53 Durg Bypass</td>
                <td className="px-4 py-3 text-yellow-400 font-bold">MODERATE (5.2/10)</td>
                <td className="px-4 py-3">Medium</td>
                <td className="px-4 py-3 text-blue-400 cursor-pointer hover:underline">Routine Maintenance Queue</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}