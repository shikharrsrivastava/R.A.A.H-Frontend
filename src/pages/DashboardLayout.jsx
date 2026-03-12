import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  Map as MapIcon, 
  AlertTriangle, 
  BarChart3, 
  Cpu, 
  Settings 
} from 'lucide-react';

export default function DashboardLayout() {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Live Monitoring', path: '/monitoring', icon: <Activity size={20} /> },
    { name: 'Map', path: '/map', icon: <MapIcon size={20} /> },
    { name: 'Complaints', path: '/complaints', icon: <AlertTriangle size={20} /> },
    { name: 'Analytics', path: '/analytics', icon: <BarChart3 size={20} /> },
    { name: 'AI System', path: '/ai-system', icon: <Cpu size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  // ... (keep your existing imports and navItems array)

  return (
    <div className="flex h-screen overflow-hidden dynamic-light-bg text-gray-800">
      
      {/* Light Theme Sidebar (Glassmorphic) */}
      <aside className="w-64 glass-panel border-r border-white/50 flex flex-col z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        {/* Brand Logo Area */}
        <div className="h-20 flex items-center px-8 border-b border-gray-200/50">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent tracking-wider">R.A.A.H.</h1>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-orange-500 shadow-lg shadow-orange-500/20 text-white font-semibold' 
                    : 'text-gray-500 hover:bg-white/60 hover:text-gray-900 font-medium'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Profile Area */}
        <div className="p-6 border-t border-gray-200/50 bg-white/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center text-white font-bold shadow-md">
              A
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">Admin Portal</p>
              <p className="text-xs text-emerald-600 flex items-center gap-1.5 font-medium mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                System Online
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col relative overflow-y-auto z-10">
        
        {/* Top Header (Glassmorphic) */}
        <header className="h-20 glass-panel border-b border-white/50 flex items-center px-10 sticky top-0 z-30">
          <h2 className="text-2xl font-bold text-gray-800 capitalize tracking-tight">
            {location.pathname.replace('/', '').replace('-', ' ') || 'Dashboard'}
          </h2>
        </header>

        {/* Page Content Container */}
        <div className="p-8 flex-1 relative">
           {/* Your individual pages (like Analytics, Map) will load in here, floating over the animated background! */}
           <Outlet /> 
        </div>
      </main>

    </div>
  );
}