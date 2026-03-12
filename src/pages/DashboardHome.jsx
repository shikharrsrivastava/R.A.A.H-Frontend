import React from 'react';

export default function DashboardHome() {
  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="h-32 bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center shadow-lg">
        <p className="text-gray-400">Total Scans panel</p>
      </div>
      <div className="h-32 bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center shadow-lg">
        <p className="text-gray-400">Active Potholes panel</p>
      </div>
      <div className="h-32 bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center shadow-lg">
        <p className="text-gray-400">Repairs Pending panel</p>
      </div>
      <div className="col-span-3 h-96 bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center shadow-lg mt-6">
        <p className="text-gray-400 text-xl">Overview Chart Goes Here</p>
      </div>
    </div>
  );
}