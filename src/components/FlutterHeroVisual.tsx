import React, { useState } from 'react';
import { Smartphone, Zap, Code2, Layers, Cpu, CheckCircle2, ShieldCheck } from 'lucide-react';

export const FlutterHeroVisual: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'app' | 'code' | 'arch'>('app');
  const [rebuildCount, setRebuildCount] = useState(42);

  const handleSimulateAction = () => {
    setRebuildCount((prev) => prev + 1);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto lg:max-w-none flex justify-center items-center">
      {/* Background Ambient Glows */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-[90px] pointer-events-none animate-pulse-glow" />
      <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-purple-600/20 rounded-full blur-[90px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }} />

      {/* Main Glass Workspace Container */}
      <div className="relative w-full rounded-2xl bg-zinc-950/80 border border-zinc-800/80 p-4 sm:p-6 backdrop-blur-xl shadow-2xl shadow-black/80 overflow-hidden group">
        
        {/* IDE Header Bar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800/80 text-xs">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="font-mono text-zinc-400 ml-2 flex items-center gap-1.5 text-[11px]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              main.dart — Flutter 3.x
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 text-[10px] font-mono border border-cyan-500/20 flex items-center gap-1">
              <Zap className="w-3 h-3" /> Hot Reload
            </span>
            <button
              onClick={handleSimulateAction}
              className="px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-mono transition-colors flex items-center gap-1 border border-zinc-700"
              title="Click to trigger state rebuild"
            >
              Rebuild ({rebuildCount})
            </button>
          </div>
        </div>

        {/* Workspace Mode Tabs */}
        <div className="flex items-center gap-2 mb-4 bg-zinc-900/90 p-1 rounded-lg border border-zinc-800">
          <button
            onClick={() => setActiveTab('app')}
            className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'app'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-semibold shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Mobile Preview
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'code'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-semibold shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            Dart & State
          </button>
          <button
            onClick={() => setActiveTab('arch')}
            className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'arch'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-semibold shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Architecture
          </button>
        </div>

        {/* Tab 1: Interactive Mobile App Mock Frame */}
        {activeTab === 'app' && (
          <div className="relative rounded-xl bg-gradient-to-b from-zinc-900 to-zinc-950 p-4 border border-zinc-800/80 min-h-[300px] flex flex-col justify-between">
            {/* Phone Notch & Status */}
            <div className="flex items-center justify-between pb-3 text-[10px] text-zinc-400 font-mono border-b border-zinc-800/50">
              <span className="flex items-center gap-1 text-cyan-400 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" /> 9:41 AM
              </span>
              <div className="w-16 h-3 bg-zinc-800 rounded-full mx-auto border border-zinc-700/50" />
              <span>5G 100%</span>
            </div>

            {/* Mobile App Screen Demo */}
            <div className="my-3 space-y-3">
              {/* App Bar */}
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-800/60 border border-zinc-700/40">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-bold text-xs">
                    ⚡
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white leading-none">Jyotishi Customer</h4>
                    <p className="text-[10px] text-zinc-400">GetX Controller: Active</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  LIVE
                </span>
              </div>

              {/* Dynamic Feature Card */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-zinc-900 via-zinc-850 to-zinc-900 border border-cyan-500/30 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-medium text-cyan-300 flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-cyan-400" /> Real-time API Pipeline
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">200 OK (38ms)</span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden mb-2">
                  <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full w-[85%] rounded-full animate-pulse" />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                  <span>Panchang & Kundli</span>
                  <span className="text-cyan-400">Reactive State</span>
                </div>
              </div>

              {/* Action Buttons Mock */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div className="overflow-hidden">
                    <div className="text-[11px] font-semibold text-zinc-200 truncate">PDF Reports</div>
                    <div className="text-[9px] text-zinc-400 truncate">Generated & Shared</div>
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="overflow-hidden">
                    <div className="text-[11px] font-semibold text-zinc-200 truncate">Payments</div>
                    <div className="text-[9px] text-zinc-400 truncate">Gateway Sync</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Nav Bar Mock */}
            <div className="pt-2 border-t border-zinc-800/60 flex justify-around text-zinc-500 text-[10px]">
              <span className="text-cyan-400 font-semibold flex flex-col items-center">Home</span>
              <span className="flex flex-col items-center">Booking</span>
              <span className="flex flex-col items-center">Kundli</span>
              <span className="flex flex-col items-center">Profile</span>
            </div>
          </div>
        )}

        {/* Tab 2: Code & Reactive Controller View */}
        {activeTab === 'code' && (
          <div className="rounded-xl bg-zinc-900/90 p-4 border border-zinc-800 font-mono text-xs overflow-x-auto min-h-[300px] text-zinc-300 leading-relaxed">
            <div className="text-zinc-500 text-[11px] mb-2">// GetX State Controller Architecture</div>
            <div><span className="text-purple-400">class</span> <span className="text-yellow-300">AstrologyController</span> <span className="text-purple-400">extends</span> <span className="text-cyan-400">GetxController</span> &#123;</div>
            <div className="pl-4 text-zinc-400"><span className="text-purple-400">final</span> <span className="text-yellow-300">ApiService</span> api = <span className="text-cyan-400">Get</span>.find();</div>
            <div className="pl-4 text-zinc-400"><span className="text-purple-400">final</span> kundliData = <span className="text-cyan-300">Rxn</span>&lt;<span className="text-yellow-300">KundliModel</span>&gt;();</div>
            <div className="pl-4 text-zinc-400"><span className="text-purple-400">final</span> isLoading = <span className="text-cyan-400">false</span>.obs;</div>
            <br />
            <div className="pl-4 text-zinc-400"><span className="text-purple-400">Future</span>&lt;<span className="text-purple-400">void</span>&gt; <span className="text-blue-400">fetchKundli</span>() <span className="text-purple-400">async</span> &#123;</div>
            <div className="pl-8 text-cyan-300">isLoading.value = <span className="text-cyan-400">true</span>;</div>
            <div className="pl-8 text-zinc-300">kundliData.value = <span className="text-purple-400">await</span> api.<span className="text-blue-400">generateKundli</span>();</div>
            <div className="pl-8 text-cyan-300">isLoading.value = <span className="text-cyan-400">false</span>;</div>
            <div className="pl-4">&#125;</div>
            <div>&#125;</div>
          </div>
        )}

        {/* Tab 3: Architecture Stack Diagram */}
        {activeTab === 'arch' && (
          <div className="rounded-xl bg-zinc-900/90 p-4 border border-zinc-800 min-h-[300px] flex flex-col justify-center gap-2">
            <div className="p-3 rounded-lg bg-zinc-800/80 border border-cyan-500/40 flex items-center justify-between text-xs">
              <span className="font-semibold text-cyan-300">1. Presentation Layer</span>
              <span className="font-mono text-[10px] text-zinc-400">Flutter Responsive Widgets & Layouts</span>
            </div>
            <div className="text-center text-cyan-400 font-mono text-[10px]">↓ Reactive Stream Data Flow</div>
            <div className="p-3 rounded-lg bg-zinc-800/80 border border-blue-500/40 flex items-center justify-between text-xs">
              <span className="font-semibold text-blue-300">2. State Management Layer</span>
              <span className="font-mono text-[10px] text-zinc-400">GetX & Provider State Containers</span>
            </div>
            <div className="text-center text-blue-400 font-mono text-[10px]">↓ Dependency Injection & Controllers</div>
            <div className="p-3 rounded-lg bg-zinc-800/80 border border-purple-500/40 flex items-center justify-between text-xs">
              <span className="font-semibold text-purple-300">3. Network & Data Layer</span>
              <span className="font-mono text-[10px] text-zinc-400">REST APIs, JSON Serializer & Local Cache</span>
            </div>
          </div>
        )}

        {/* Floating Accent Badges */}
        <div className="absolute -bottom-2 -left-2 bg-zinc-900/95 border border-cyan-500/40 rounded-lg p-2 shadow-xl backdrop-blur-md flex items-center gap-2 hidden sm:flex">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-[11px] font-mono text-zinc-200">State: <strong className="text-cyan-400">GetX / Provider</strong></span>
        </div>

        <div className="absolute -top-2 -right-2 bg-zinc-900/95 border border-purple-500/40 rounded-lg p-2 shadow-xl backdrop-blur-md flex items-center gap-2 hidden sm:flex">
          <Code2 className="w-3.5 h-3.5 text-purple-400" />
          <span className="text-[11px] font-mono text-zinc-200">Language: <strong className="text-purple-400">Dart 3.x</strong></span>
        </div>
      </div>
    </div>
  );
};
