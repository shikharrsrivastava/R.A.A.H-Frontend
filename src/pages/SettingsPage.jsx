import React, { useState } from 'react';
import { Bell, Shield, User, Monitor, Eye } from 'lucide-react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);

  return (
    <div className="flex flex-col h-full space-y-8 relative z-10 w-full mb-8">

      {/* Header handled by Layout, but we can add specific subsection headers if needed */}
      <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <User className="text-blue-500" size={28} /> Account Preferences
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-5 bg-white/50 rounded-xl border border-gray-200/50 shadow-sm transition-transform hover:-translate-y-0.5">
            <div>
              <p className="font-bold text-gray-800 text-lg">Profile Information</p>
              <p className="text-gray-500 font-medium mt-1">Update your personal details and role</p>
            </div>
            <button className="px-5 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-semibold rounded-xl text-sm transition-colors shadow-sm">
              Edit Profile
            </button>
          </div>

          <div className="flex items-center justify-between p-5 bg-white/50 rounded-xl border border-gray-200/50 shadow-sm transition-transform hover:-translate-y-0.5">
            <div>
              <p className="font-bold text-gray-800 text-lg">Password & Security</p>
              <p className="text-gray-500 font-medium mt-1">Manage 2FA and password changes</p>
            </div>
            <button className="px-5 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-semibold rounded-xl text-sm transition-colors shadow-sm">
              Security Settings
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <Monitor className="text-emerald-500" size={28} /> System Preferences
        </h3>

        <div className="space-y-4">
          {/* Toggle Switch Item */}
          <div className="flex items-center justify-between p-5 bg-white/50 rounded-xl border border-gray-200/50 shadow-sm transition-transform hover:-translate-y-0.5">
            <div className="flex items-center gap-4">
              <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                <Bell className="text-blue-500" size={24} />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-lg">Push Notifications</p>
                <p className="text-gray-500 font-medium mt-1">Receive alerts for new potholes</p>
              </div>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-14 h-7 rounded-full p-1 transition-colors shadow-inner flex items-center ${notifications ? 'bg-emerald-500' : 'bg-gray-300'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${notifications ? 'translate-x-7' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-5 bg-white/50 rounded-xl border border-gray-200/50 shadow-sm transition-transform hover:-translate-y-0.5">
            <div className="flex items-center gap-4">
              <div className="bg-amber-50 p-3 rounded-xl border border-amber-100">
                <Eye className="text-amber-500" size={24} />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-lg">Dark Mode</p>
                <p className="text-gray-500 font-medium mt-1">Toggle application theme</p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-14 h-7 rounded-full p-1 transition-colors shadow-inner flex items-center ${darkMode ? 'bg-emerald-500' : 'bg-gray-300'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${darkMode ? 'translate-x-7' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-5 bg-white/50 rounded-xl border border-gray-200/50 shadow-sm transition-transform hover:-translate-y-0.5">
            <div className="flex items-center gap-4">
              <div className="bg-blue-50 p-3 rounded-xl border border-purple-100">
                <Shield className="text-purple-500" size={24} />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-lg">Data Sharing</p>
                <p className="text-gray-500 font-medium mt-1">Share anonymous usage data</p>
              </div>
            </div>
            <button
              onClick={() => setDataSharing(!dataSharing)}
              className={`w-14 h-7 rounded-full p-1 transition-colors shadow-inner flex items-center ${dataSharing ? 'bg-emerald-500' : 'bg-gray-300'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${dataSharing ? 'translate-x-7' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}