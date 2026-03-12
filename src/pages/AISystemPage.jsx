import React, { useState } from 'react';
import { Cpu, Target, Database, ArrowRight, Image as ImageIcon, Crosshair, AlertTriangle, MapPin, FileText, Wrench } from 'lucide-react';

export default function AISystemPage() {
  const [activeTab, setActiveTab] = useState('pipeline'); // 'pipeline', 'accuracy', 'dataset'

  // The pipeline steps based on your screenshot
  const pipelineSteps = [
    { name: 'Image', icon: <ImageIcon size={24} />, desc: 'Frame Extraction' },
    { name: 'Detection', icon: <Crosshair size={24} />, desc: 'YOLOv8 Inference' },
    { name: 'Severity', icon: <AlertTriangle size={24} />, desc: 'Depth/Size Calc' },
    { name: 'Geo Tag', icon: <MapPin size={24} />, desc: 'GPS Mapping' },
    { name: 'Complaint', icon: <FileText size={24} />, desc: 'API Payload Generation' },
    { name: 'Repair Tracking', icon: <Wrench size={24} />, desc: 'Closed-Loop Verification' },
  ];

  return (
    <div className="flex flex-col h-full space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2"><Cpu className="text-blue-400"/> AI Intelligence Core</h2>
        <p className="text-gray-400 text-sm">System architecture, model performance, and inference pipeline.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-700 pb-4">
        <button 
          onClick={() => setActiveTab('pipeline')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'pipeline' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' : 'text-gray-400 hover:text-white'}`}
        >
          Detection Pipeline
        </button>
        <button 
          onClick={() => setActiveTab('accuracy')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'accuracy' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' : 'text-gray-400 hover:text-white'}`}
        >
          Model Accuracy
        </button>
        <button 
          onClick={() => setActiveTab('dataset')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'dataset' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50' : 'text-gray-400 hover:text-white'}`}
        >
          Dataset Samples
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        
        {/* TAB 1: PIPELINE ANIMATION */}
        {activeTab === 'pipeline' && (
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-8 shadow-lg">
            <h3 className="text-white font-bold mb-8 text-center text-xl tracking-widest uppercase">Autonomous Workflow</h3>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 w-full overflow-x-auto pb-4">
              {pipelineSteps.map((step, index) => (
                <React.Fragment key={step.name}>
                  {/* Pipeline Node */}
                  <div className="flex flex-col items-center flex-shrink-0 w-32 group">
                    <div className="w-16 h-16 rounded-full bg-gray-900 border-2 border-blue-500 flex items-center justify-center text-blue-400 mb-3 shadow-[0_0_15px_rgba(37,99,235,0.2)] group-hover:bg-blue-900/50 transition-colors">
                      {step.icon}
                    </div>
                    <span className="text-white font-bold text-sm text-center">{step.name}</span>
                    <span className="text-gray-500 text-xs text-center mt-1">{step.desc}</span>
                  </div>
                  
                  {/* Arrow separator (don't show after the last item) */}
                  {index < pipelineSteps.length - 1 && (
                    <div className="hidden md:flex text-gray-600 animate-pulse">
                      <ArrowRight size={24} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MODEL ACCURACY */}
        {activeTab === 'accuracy' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Target className="text-green-400"/> Current Model Metrics</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex justify-between border-b border-gray-700 pb-2"><span>Mean Average Precision (mAP@50):</span> <span className="text-white font-mono">94.2%</span></li>
                <li className="flex justify-between border-b border-gray-700 pb-2"><span>Inference Speed (RTX 4090):</span> <span className="text-white font-mono">12 ms/frame</span></li>
                <li className="flex justify-between border-b border-gray-700 pb-2"><span>False Positive Rate:</span> <span className="text-white font-mono">&lt; 2.5%</span></li>
                <li className="flex justify-between"><span>Architecture:</span> <span className="text-white font-mono text-blue-400">YOLOv8-Custom</span></li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 3: DATASET SAMPLES */}
        {activeTab === 'dataset' && (
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
             <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Database className="text-yellow-400"/> Training Data Representation</h3>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[1, 2, 3, 4].map(num => (
                 <div key={num} className="bg-gray-900 aspect-square rounded border border-gray-600 flex items-center justify-center relative overflow-hidden group">
                   <p className="text-gray-600 text-xs font-mono z-10">SAMPLE_0{num}</p>
                   {/* Fake bounding box overlay */}
                   <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border-2 border-green-500 bg-green-500/10 opacity-50 group-hover:opacity-100 transition-opacity"></div>
                 </div>
               ))}
             </div>
          </div>
        )}

      </div>
    </div>
  );
}