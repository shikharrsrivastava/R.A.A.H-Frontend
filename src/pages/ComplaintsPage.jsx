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
    <div className="flex flex-col h-full space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Grievance Lifecycle</h2>
        <p className="text-gray-400 text-sm">Automated complaint tracking and resolution verification.</p>
      </div>

      {/* Internal Tabs */}
      <div className="flex gap-4 border-b border-gray-700 pb-4">
        <button 
          onClick={() => setActiveTab('filed')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'filed' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <FileText size={18} /> Filed Complaints
        </button>
        <button 
          onClick={() => setActiveTab('pending')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'pending' ? 'bg-orange-600/20 text-orange-400 border border-orange-500/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <Wrench size={18} /> Pending Repairs
        </button>
        <button 
          onClick={() => setActiveTab('resolved')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'resolved' ? 'bg-green-600/20 text-green-400 border border-green-500/50' : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <CheckCircle size={18} /> Resolved Cases
        </button>
      </div>

      {/* Complaints List */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {filteredComplaints.length === 0 ? (
          <div className="text-center text-gray-500 py-10 border border-dashed border-gray-700 rounded-xl">
            No complaints found in this category.
          </div>
        ) : (
          filteredComplaints.map((complaint) => (
            <div key={complaint.id} className="bg-gray-800 border border-gray-700 p-5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              {/* Left Side: ID & Location */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-blue-400 bg-blue-900/30 px-2 py-1 rounded">
                    {complaint.id}
                  </span>
                  <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${
                    complaint.severity === 'Critical' ? 'bg-red-900/50 text-red-400' : 
                    complaint.severity === 'High' ? 'bg-orange-900/50 text-orange-400' : 'bg-yellow-900/50 text-yellow-400'
                  }`}>
                    {complaint.severity}
                  </span>
                </div>
                <h3 className="text-white font-medium flex items-center gap-2">
                  <MapPin size={16} className="text-gray-500" />
                  {complaint.location}
                </h3>
              </div>

              {/* Middle Side: Dates & Agency */}
              <div className="flex flex-col gap-1 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Clock size={14} /> 
                  Filed: {complaint.date}
                </div>
                <div className="flex items-center gap-2">
                  <AlertCircle size={14} /> 
                  Routed to: <span className="text-gray-300">{complaint.agency}</span>
                </div>
              </div>

              {/* Right Side: Actions */}
              <div className="flex items-center gap-3">
                <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                  View API Logs
                </button>
                {activeTab === 'pending' && (
                  <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm transition-colors">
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