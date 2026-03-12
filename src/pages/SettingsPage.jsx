import React, { useState } from 'react';
import { Bell, Shield, User, Monitor, Eye } from 'lucide-react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);

  return (
    <div className="flex flex-col h-full space-y-6">
      
      {/* Header handled by Layout, but we can add specific subsection headers if needed */}
      <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6 shadow-lg backdrop-blur-sm">
        <h3 className="text-xl font-bold text-gray-200 mb-6 flex items-center gap-2">
          <User className="text-blue-400" /> Account Preferences
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg border border-gray-700">
            <div>
              <p className="font-medium text-gray-200">Profile Information</p>
              <p className="text-sm text-gray-400">Update your personal details and role</p>
            </div>
            <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm transition-colors">
              Edit Profile
            </button>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg border border-gray-700">
            <div>
              <p className="font-medium text-gray-200">Password & Security</p>
              <p className="text-sm text-gray-400">Manage 2FA and password changes</p>
            </div>
            <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm transition-colors">
              Security Settings
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6 shadow-lg backdrop-blur-sm">
        <h3 className="text-xl font-bold text-gray-200 mb-6 flex items-center gap-2">
          <Monitor className="text-green-400" /> System Preferences
        </h3>
        
        <div className="space-y-4">
          {/* Toggle Switch Item */}
          <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg border border-gray-700">
            <div className="flex items-center gap-3">
              <Bell className="text-gray-400" size={20} />
              <div>
                <p className="font-medium text-gray-200">Push Notifications</p>
                <p className="text-sm text-gray-400">Receive alerts for new potholes</p>
              </div>
            </div>
            <button 
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full p-1 transition-colors ${notifications ? 'bg-blue-600' : 'bg-gray-600'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transform transition-transform ${notifications ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg border border-gray-700">
            <div className="flex items-center gap-3">
              <Eye className="text-gray-400" size={20} />
              <div>
                <p className="font-medium text-gray-200">Dark Mode</p>
                <p className="text-sm text-gray-400">Toggle application theme</p>
              </div>
            </div>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-6 rounded-full p-1 transition-colors ${darkMode ? 'bg-blue-600' : 'bg-gray-600'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transform transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg border border-gray-700">
            <div className="flex items-center gap-3">
              <Shield className="text-gray-400" size={20} />
              <div>
                <p className="font-medium text-gray-200">Data Sharing</p>
                <p className="text-sm text-gray-400">Share anonymous usage data</p>
              </div>
            </div>
            <button 
              onClick={() => setDataSharing(!dataSharing)}
              className={`w-12 h-6 rounded-full p-1 transition-colors ${dataSharing ? 'bg-blue-600' : 'bg-gray-600'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transform transition-transform ${dataSharing ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}