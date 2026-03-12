import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './pages/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import LiveMonitoringPage from './pages/LiveMonitoringPage';
import MapPage from './pages/MapPage';
import ComplaintsPage from './pages/ComplaintsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import AISystemPage from './pages/AISystemPage';
import AboutPage from './pages/AboutPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        {/* Make sure this line exists exactly like this! */}
        <Route path="/about" element={<AboutPage />} />

        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardHome />} />
          <Route path="/monitoring" element={<LiveMonitoringPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/complaints" element={<ComplaintsPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/ai-system" element={<AISystemPage />} />
        </Route>
      </Routes>
    </Router>
  );
}