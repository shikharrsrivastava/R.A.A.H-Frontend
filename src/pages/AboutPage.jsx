import React from 'react';
import { Info, Code, Users, Award, Target, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="flex flex-col h-full space-y-8 overflow-y-auto pb-12 px-4 max-w-5xl mx-auto w-full pt-8">
      
      {/* Top Navigation Back to Dashboard/Home */}
      <div className="flex justify-between items-center border-b border-gray-800 pb-4">
        <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
          ← Back to Home
        </Link>
        <Link to="/dashboard" className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium">
          Go to Dashboard →
        </Link>
      </div>

      <div className="text-center py-4">
        <h2 className="text-5xl font-bold text-blue-400 mb-3 tracking-wide">R.A.A.H.</h2>
        <p className="text-2xl text-gray-300 font-medium">Road Anomaly Analysis and Healthcare</p>
      </div>

      <div className="grid grid-cols-1 gap-8 mt-2">
        
        {/* The Core Problem & Our Mission */}
        <section className="bg-gray-800/80 border border-gray-700 p-8 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3"><Info className="text-blue-400"/> The Problem: "The road does not report itself"</h3>
          <p className="text-gray-300 leading-relaxed text-lg mb-4">
            Large potholes on state and national highways cause accidents and vehicle damage daily. 
            Currently, detection depends on manual inspection rounds or citizen complaints. Both are slow, incomplete, and reactive. 
            By the time a complaint is filed, reviewed, and routed, the damage is already done.
          </p>
          <div className="border-l-4 border-blue-500 pl-4 bg-gray-900/50 p-4 rounded-r-lg">
            <h4 className="text-lg font-bold text-white mb-2">The R.A.A.H. Solution</h4>
            <p className="text-gray-400 text-base">
              R.A.A.H. is an autonomous system that processes road surface data at scale. It detects potholes, geolocates them, classifies them by severity, and initiates a complaint through government grievance channels (like PG Portal) with <strong>zero human intervention</strong>. Crucially, it tracks resolution to ensure reports don't get lost in a queue.
            </p>
          </div>
        </section>

        {/* Hackathon Alignment */}
        <section className="bg-gray-800/80 border border-gray-700 p-8 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3"><Target className="text-red-400"/> CHIPS PS-02 Alignment</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
              <h4 className="font-bold text-blue-300 mb-1">1. Computer Vision</h4>
              <p className="text-sm text-gray-400">Pothole segmentation at road patch scale using automated CV pipelines.</p>
            </div>
            <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
              <h4 className="font-bold text-blue-300 mb-1">2. Geo & Severity</h4>
              <p className="text-sm text-gray-400">Precise geotagging and severity scoring to filter out surface cracks from submission-worthy potholes.</p>
            </div>
            <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
              <h4 className="font-bold text-blue-300 mb-1">3. Loop Closure</h4>
              <p className="text-sm text-gray-400">Re-detecting the same location post-complaint to verify repair and intelligently re-escalate if needed.</p>
            </div>
            <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
              <h4 className="font-bold text-blue-300 mb-1">4. Risk Assessment</h4>
              <p className="text-sm text-gray-400">Priority heat maps ranking complaint urgency by accident risk, not just physical size.</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Technology Stack */}
          <section className="bg-gray-800/80 border border-gray-700 p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3"><Layers className="text-green-400"/> Architecture</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex flex-col border-b border-gray-700 pb-2">
                <span className="font-bold text-white">Frontend Dashboard</span>
                <span className="text-sm text-gray-400">React, Vite, Tailwind CSS, Lucide Icons</span>
              </li>
              <li className="flex flex-col border-b border-gray-700 pb-2">
                <span className="font-bold text-white">AI / Machine Learning</span>
                <span className="text-sm text-gray-400">Computer Vision Pipeline (YOLO/Custom) for segmentation</span>
              </li>
              <li className="flex flex-col border-b border-gray-700 pb-2">
                <span className="font-bold text-white">Backend & Automation</span>
                <span className="text-sm text-gray-400">API Webhooks for Govt Portal Integration (PG Portal equivalent)</span>
              </li>
            </ul>
          </section>

          {/* Hackathon Info */}
          <section className="bg-gray-800/80 border border-gray-700 p-8 rounded-xl shadow-lg flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3"><Award className="text-yellow-400"/> AIML Hackathon</h3>
              <div className="bg-gray-900 p-5 rounded-lg border border-gray-700 mb-6">
                <p className="text-gray-300 text-lg mb-2"><strong>Agency:</strong> CHIPS</p>
                <p className="text-gray-300 text-lg"><strong>Domain:</strong> Road Safety: AI + Remote Sensing</p>
              </div>
            </div>
            
            {/* Team Placeholder */}
            <div>
              <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2"><Users size={18} className="text-purple-400"/> The Team</h4>
              <p className="text-sm text-gray-400 italic">Built by [Your Team Name] over 36 hours.</p>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}