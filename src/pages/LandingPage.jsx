import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Crosshair, Wrench } from 'lucide-react';

export default function LandingPage() {
  // State to control whether the intro video is playing
  const [introPlaying, setIntroPlaying] = useState(true);

  return (
    <div className="relative min-h-screen bg-[#fdfbf7] overflow-hidden font-sans">
      
      {/* =========================================
          PART 1: THE INTRO SEQUENCE
      ========================================== */}
      <AnimatePresence>
        {introPlaying && (
          <motion.div
            key="intro-sequence"
            initial={{ opacity: 1 }}
            // The "Screen Break / Fly Through" exit animation
            exit={{ opacity: 0, scale: 2, filter: "blur(20px)" }} 
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }} // Cinematic easing
            className="absolute inset-0 z-50 bg-black flex items-center justify-center"
          >
            <video 
              autoPlay 
              muted 
              playsInline
              onEnded={() => setIntroPlaying(false)} // Triggers the transition automatically!
              className="w-full h-full object-cover"
            >
              <source src="/intro-video.mp4" type="video/mp4" />
            </video>
            
            {/* Intro Logo Overlay - Full Left Sidebar (25% Width) */}
            <motion.div 
               initial={{ x: "-100%" }}
               animate={{ x: 0 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
               className="absolute top-0 left-0 w-1/4 h-full z-10 flex items-center justify-center bg-amber-200/30 backdrop-blur-xl border-r border-amber-300/50 shadow-[20px_0_60px_rgba(251,191,36,0.4)]"
            >
                <img 
                  src="/logo.png" 
                  alt="RAAH Logo"
                  className="w-full scale-150 object-contain"
                  style={{ mixBlendMode: 'multiply', filter: 'contrast(1.2)' }}
                />
            </motion.div>

            {/* Skip button just in case the judges want to move faster */}
            <button 
              onClick={() => setIntroPlaying(false)}
              className="absolute bottom-8 right-8 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white/70 hover:text-white transition-all text-sm font-medium tracking-wide"
            >
              Skip Sequence
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================
          PART 2: THE HOMEPAGE (REVEALED AFTER)
      ========================================== */}
      {!introPlaying && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="relative min-h-screen flex flex-col items-center justify-center p-8"
        >
          
            {/* Live Background Video (Drone Shot) */}
            <div className="absolute inset-0 w-full h-full z-0">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover scale-105"
              >
                <source src="/bg-video.mp4" type="video/mp4" />
              </video>
              
              {/* Overlay removed to make video fully visible */}
            </div>

            {/* Main Content (Spotlight Logo & UI) */}
            <div className="z-10 w-full max-w-5xl flex flex-col items-center">
              
              {/* Spotlight Logo - Large Size, No Glass Box */}
              <motion.img
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                src="/logo.png" 
                alt="RAAH Logo"
                className="w-80 md:w-[32rem] mb-8"
                style={{ mixBlendMode: 'multiply', filter: 'contrast(1.1)' }}
              />

            {/* Hero Glass Panel */}
            <motion.header 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(31,38,135,0.07)] rounded-3xl p-10 text-center w-full"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-[#1e293b] tracking-tight">
                Autonomous Pothole Intelligence
              </h2>
              <p className="max-w-2xl mx-auto text-[#475569] mb-8 text-lg font-medium">
                The road does not report itself. We process highway surface data at scale to detect, geotag, and automate grievance routing with zero human intervention.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/login">
                  <button className="w-full sm:w-auto bg-[#004b73] hover:bg-[#003857] shadow-xl shadow-[#004b73]/20 text-white font-bold py-4 px-10 rounded-xl transition-all transform hover:scale-105">
                    Launch Platform
                  </button>
                </Link>
                <Link to="/about">
                  <button className="w-full sm:w-auto bg-white/60 hover:bg-white border border-gray-200 text-[#004b73] font-bold py-4 px-10 rounded-xl transition-all backdrop-blur-md">
                    System Architecture
                  </button>
                </Link>
              </div>
            </motion.header>

            {/* Feature Cards */}
            <motion.section 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="grid md:grid-cols-3 gap-6 w-full mt-8"
            >
              {[
                { icon: <Crosshair size={28} className="text-[#004b73] mb-3"/>, title: "Vision AI", desc: "Real-time surface anomaly detection & severity scoring." },
                { icon: <AlertTriangle size={28} className="text-[#f97316] mb-3"/>, title: "Automated Filing", desc: "API payloads sent directly to CHIPS PG Portals." },
                { icon: <Wrench size={28} className="text-[#10b981] mb-3"/>, title: "Closed Loop", desc: "Post-repair verification to ensure road safety." }
              ].map((feature, idx) => (
                <div key={idx} className="bg-white/50 backdrop-blur-lg border border-white/60 p-6 rounded-2xl hover:bg-white/80 transition-all cursor-pointer shadow-sm hover:shadow-xl transform hover:-translate-y-1">
                  {feature.icon}
                  <h4 className="text-xl font-bold text-[#1e293b] mb-1">{feature.title}</h4>
                  <p className="text-[#475569] font-medium">{feature.desc}</p>
                </div>
              ))}
            </motion.section>

          </div>
        </motion.div>
      )}

    </div>
  );
}