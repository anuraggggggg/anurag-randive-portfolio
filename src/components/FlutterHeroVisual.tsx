import React, { useState } from 'react';
import { Zap, Sparkles, Calendar, Download, Users, Clock } from 'lucide-react';

export const FlutterHeroVisual: React.FC = () => {
  const [activeApp, setActiveApp] = useState<'jyotishi' | 'umeed' | 'pandit' | 'attendance'>('jyotishi');
  const [rebuildCount, setRebuildCount] = useState(14);
  const [pdfGenerating, setPdfGenerating] = useState(false);

  const handleSimulateAction = () => {
    setPdfGenerating(true);
    setTimeout(() => {
      setPdfGenerating(false);
      setRebuildCount((prev) => prev + 1);
    }, 1200);
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-center py-4">
      {/* Background Soft Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-[500px] bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-purple-600/20 rounded-full blur-[90px] pointer-events-none" />

      {/* 3D Realistic Smartphone Hardware Frame */}
      <div className="relative w-[280px] sm:w-[310px] h-[570px] sm:h-[610px] rounded-[44px] bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-950 p-3 shadow-2xl shadow-black/90 border-[3px] border-zinc-700/80 ring-1 ring-white/10 group transition-transform duration-500 hover:scale-[1.01]">
        
        {/* Side Buttons Hardware Mock */}
        <div className="absolute -left-[5px] top-24 w-[3px] h-10 bg-zinc-700 rounded-l-sm" />
        <div className="absolute -left-[5px] top-38 w-[3px] h-12 bg-zinc-700 rounded-l-sm" />
        <div className="absolute -right-[5px] top-28 w-[3px] h-16 bg-zinc-700 rounded-r-sm" />

        {/* Inner Device Screen Bezel */}
        <div className="relative w-full h-full rounded-[36px] bg-zinc-950 overflow-hidden border border-zinc-800 flex flex-col justify-between select-none">
          
          {/* Top Notch / Dynamic Island */}
          <div className="pt-3 pb-2 px-6 bg-zinc-950 flex items-center justify-between z-20 shrink-0 border-b border-zinc-900">
            {/* Status Clock */}
            <span className="text-[11px] font-mono font-semibold text-zinc-300">9:41</span>
            
            {/* Camera Pill */}
            <div className="w-20 h-4 bg-black rounded-full flex items-center justify-center gap-2 border border-zinc-800/80">
              <div className="w-2 h-2 rounded-full bg-zinc-900 border border-zinc-700" />
              <div className="w-1.5 h-1.5 rounded-full bg-blue-900/60" />
            </div>

            {/* Battery & Network */}
            <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 font-mono">
              <span>5G</span>
              <div className="w-4 h-2 rounded-sm border border-zinc-400 p-[1px] flex items-center">
                <div className="w-full h-full bg-cyan-400 rounded-px" />
              </div>
            </div>
          </div>

          {/* Interactive Mobile App Selector Header */}
          <div className="px-3 py-2 bg-zinc-900/90 border-b border-zinc-800/80 shrink-0">
            <div className="text-[10px] font-mono text-cyan-400 font-semibold mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Zap className="w-3 h-3 text-cyan-400" /> Live App Selector
              </span>
              <span className="text-zinc-500 text-[9px]">Tap to Switch</span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              <button
                onClick={() => setActiveApp('jyotishi')}
                className={`py-1 rounded-md text-[9px] font-mono font-medium transition-all ${
                  activeApp === 'jyotishi'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-bold shadow'
                    : 'bg-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                Jyotishi
              </button>
              <button
                onClick={() => setActiveApp('umeed')}
                className={`py-1 rounded-md text-[9px] font-mono font-medium transition-all ${
                  activeApp === 'umeed'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-bold shadow'
                    : 'bg-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                Umeed
              </button>
              <button
                onClick={() => setActiveApp('pandit')}
                className={`py-1 rounded-md text-[9px] font-mono font-medium transition-all ${
                  activeApp === 'pandit'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-bold shadow'
                    : 'bg-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                Pandit
              </button>
              <button
                onClick={() => setActiveApp('attendance')}
                className={`py-1 rounded-md text-[9px] font-mono font-medium transition-all ${
                  activeApp === 'attendance'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-bold shadow'
                    : 'bg-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                Attend.
              </button>
            </div>
          </div>

          {/* Dynamic Mobile App Screen Viewport */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
            
            {/* APP 1: JYOTISHI CUSTOMER APP */}
            {activeApp === 'jyotishi' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="p-3 rounded-xl bg-zinc-900 border border-cyan-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      Jyotishi Panchang & Kundli
                    </span>
                    <span className="text-[9px] font-mono bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-500/20">
                      GetX State
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400 leading-snug">
                    Real-time astrological chart calculation & Kundli report generator.
                  </p>
                </div>

                {/* Planetary Positions Widget */}
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2">
                  <div className="text-[10px] font-mono text-amber-400 flex items-center justify-between">
                    <span>Panchang & Planetary Chart</span>
                    <span>200 OK</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 rounded bg-zinc-950 border border-zinc-800">
                      <span className="text-zinc-500 block text-[9px]">Sun Sign</span>
                      <span className="font-bold text-zinc-200">Leo (Simha)</span>
                    </div>
                    <div className="p-2 rounded bg-zinc-950 border border-zinc-800">
                      <span className="text-zinc-500 block text-[9px]">Moon Nakshatra</span>
                      <span className="font-bold text-cyan-300">Rohini</span>
                    </div>
                  </div>
                </div>

                {/* PDF Report Generation Action */}
                <div className="p-3 rounded-xl bg-gradient-to-r from-zinc-900 to-zinc-850 border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-zinc-200">Kundli PDF Exporter</span>
                    <span className="text-zinc-500 text-[9px]">Rebuilds: {rebuildCount}</span>
                  </div>
                  <button
                    onClick={handleSimulateAction}
                    disabled={pdfGenerating}
                    className="w-full py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-bold text-[10px] flex items-center justify-center gap-1.5 shadow active:scale-95 transition-transform"
                  >
                    {pdfGenerating ? (
                      <>
                        <Zap className="w-3 h-3 animate-spin text-zinc-950" />
                        <span>Generating Kundli PDF...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3 h-3" />
                        <span>Download Kundli Report</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* APP 2: UMEED APP */}
            {activeApp === 'umeed' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="p-3 rounded-xl bg-zinc-900 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                      <Users className="w-3 h-3 text-emerald-400" /> Umeed Platform
                    </span>
                    <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20">
                      REST API
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400">
                    Healthcare & social community engagement app optimized for 0 redundant widget rebuilds.
                  </p>
                </div>

                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-between text-[10px]">
                  <span className="text-zinc-300">Community Response Time</span>
                  <span className="font-mono text-emerald-400 font-bold">24ms</span>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-between text-[10px]">
                  <span className="text-zinc-300">Crash Rate Improvement</span>
                  <span className="font-mono text-cyan-400 font-bold">-85% Crashes</span>
                </div>
              </div>
            )}

            {/* APP 3: PANDIT APP */}
            {activeApp === 'pandit' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="p-3 rounded-xl bg-zinc-900 border border-violet-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-violet-400" /> Pandit Partner App
                    </span>
                    <span className="text-[9px] font-mono bg-violet-500/10 text-violet-300 px-1.5 py-0.5 rounded border border-violet-500/20">
                      Booking Sync
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400">
                    Real-time astrologer session booking & integrated payment gateway.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-zinc-300 font-medium">Session Slot Booking</span>
                    <span className="text-emerald-400 font-mono text-[9px]">AVAILABLE</span>
                  </div>
                  <div className="p-2 rounded bg-zinc-900 border border-zinc-800 text-[10px] flex justify-between">
                    <span className="text-zinc-400">Today, 4:00 PM</span>
                    <span className="text-cyan-400 font-bold">Confirmed</span>
                  </div>
                </div>
              </div>
            )}

            {/* APP 4: ATTENDANCE APP */}
            {activeApp === 'attendance' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="p-3 rounded-xl bg-zinc-900 border border-blue-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-blue-400" /> Attendance Suite
                    </span>
                    <span className="text-[9px] font-mono bg-blue-500/10 text-blue-300 px-1.5 py-0.5 rounded border border-blue-500/20">
                      Provider State
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400">
                    Refactored workforce attendance engine with keyboard visibility handling.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1 text-[10px]">
                  <div className="flex justify-between text-zinc-300">
                    <span>Shift Status:</span>
                    <span className="text-emerald-400 font-bold">Punch In Active</span>
                  </div>
                  <div className="flex justify-between text-zinc-400 text-[9px]">
                    <span>Location: Mumbai HQ</span>
                    <span>9:00 AM</span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Bottom Mobile Dock Navigation Bar */}
          <div className="px-4 py-2 bg-zinc-950 border-t border-zinc-900 flex items-center justify-around text-zinc-500 text-[9px] font-medium shrink-0">
            <span className="text-cyan-400 font-bold flex flex-col items-center">
              <span>Home</span>
              <span className="w-1 h-1 rounded-full bg-cyan-400 mt-0.5" />
            </span>
            <span className="flex flex-col items-center">Bookings</span>
            <span className="flex flex-col items-center">Kundli</span>
            <span className="flex flex-col items-center">Profile</span>
          </div>

          {/* Bottom iPhone Home Indicator Pill */}
          <div className="py-1 bg-zinc-950 flex justify-center shrink-0">
            <div className="w-24 h-1 bg-zinc-700 rounded-full" />
          </div>

        </div>
      </div>

      {/* Floating Developer Badges around the Mobile Phone Shell */}
      <div className="absolute top-10 -right-4 sm:-right-8 bg-zinc-900/95 border border-cyan-500/40 rounded-xl p-2.5 shadow-2xl backdrop-blur-md flex items-center gap-2 z-30 hidden sm:flex">
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        <span className="text-[11px] font-mono text-zinc-200">
          State: <strong className="text-cyan-400">GetX / Provider / BLoC</strong>
        </span>
      </div>

      <div className="absolute bottom-16 -left-4 sm:-left-8 bg-zinc-900/95 border border-purple-500/40 rounded-xl p-2.5 shadow-2xl backdrop-blur-md flex items-center gap-2 z-30 hidden sm:flex">
        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
        <span className="text-[11px] font-mono text-zinc-200">
          Framework: <strong className="text-purple-400">Flutter 3.x</strong>
        </span>
      </div>

    </div>
  );
};
