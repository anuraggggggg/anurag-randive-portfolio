import React, { useState } from 'react';
import { Cpu, Layers, Smartphone, Code2, Globe, Wrench, Terminal, Database } from 'lucide-react';

interface TechNode {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: any;
  color: string;
}

export const TechOrbit: React.FC = () => {
  const [hoveredNode, setHoveredNode] = useState<TechNode | null>(null);

  const techNodes: TechNode[] = [
    { id: 'dart', name: 'Dart', category: 'Language', description: 'Strongly typed client language optimized for multi-platform UI', icon: Code2, color: 'text-blue-400 border-blue-500/40 bg-blue-500/10' },
    { id: 'bloc', name: 'BLoC', category: 'State Management', description: 'Predictable state management & event-driven architecture pattern using flutter_bloc', icon: Layers, color: 'text-indigo-400 border-indigo-500/40 bg-indigo-500/10' },
    { id: 'getx', name: 'GetX', category: 'State Management', description: 'Reactive state management, route navigation & dependency injection', icon: Layers, color: 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10' },
    { id: 'provider', name: 'Provider', category: 'State Management', description: 'Scalable state container & dependency injection framework', icon: Cpu, color: 'text-purple-400 border-purple-500/40 bg-purple-500/10' },
    { id: 'rest', name: 'REST APIs', category: 'Integration', description: 'Asynchronous HTTP networking, payload parsing & status polling', icon: Globe, color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' },
    { id: 'git', name: 'Git', category: 'Version Control', description: 'Distributed version control & collaborative workflow', icon: Terminal, color: 'text-amber-400 border-amber-500/40 bg-amber-500/10' },
    { id: 'github', name: 'GitHub', category: 'Platform', description: 'Repository hosting, code reviews & CI/CD deployment', icon: Wrench, color: 'text-zinc-200 border-zinc-500/40 bg-zinc-500/10' },
    { id: 'androidstudio', name: 'Android Studio', category: 'IDE & Tools', description: 'Native android profiling, emulator management & Gradle builds', icon: Database, color: 'text-green-400 border-green-500/40 bg-green-500/10' },
    { id: 'vscode', name: 'VS Code', category: 'Primary IDE', description: 'Customized Flutter/Dart development workspace & extensions', icon: Code2, color: 'text-sky-400 border-sky-500/40 bg-sky-500/10' },
  ];

  return (
    <section id="techorbit" className="py-20 relative bg-zinc-950/60 border-y border-zinc-900 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>Tech Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technology Orbit
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Flutter at the center, surrounded by core technologies, state management tools, and developer environments.
          </p>
        </div>

        {/* Orbit Grid Visual Container */}
        <div className="relative max-w-3xl mx-auto min-h-[380px] sm:min-h-[460px] flex items-center justify-center">
          
          {/* Orbital Rings SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 500 500">
            <circle cx="250" cy="250" r="110" fill="none" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="250" cy="250" r="180" fill="none" stroke="rgba(168, 85, 247, 0.25)" strokeWidth="1" strokeDasharray="6 6" />
          </svg>

          {/* Central Flutter Node */}
          <div className="relative z-20 p-6 rounded-3xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 text-white shadow-2xl shadow-cyan-500/40 border-2 border-cyan-300 animate-pulse-glow flex flex-col items-center justify-center text-center w-36 h-36 sm:w-44 sm:h-44 group cursor-pointer">
            <Smartphone className="w-10 h-10 sm:w-12 sm:h-12 group-hover:scale-110 transition-transform duration-300 text-cyan-200" />
            <span className="font-extrabold text-base sm:text-lg tracking-tight mt-1">Flutter</span>
            <span className="text-[10px] font-mono text-cyan-200 uppercase tracking-wider">Central Core</span>
          </div>

          {/* Orbiting Satellite Nodes Grid Display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 items-center justify-items-center">
              {techNodes.map((node) => {
                const IconComp = node.icon;
                const isHovered = hoveredNode?.id === node.id;

                return (
                  <div
                    key={node.id}
                    onMouseEnter={() => setHoveredNode(node)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className={`relative z-30 p-3.5 rounded-2xl border backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center gap-3 shadow-lg ${node.color} ${
                      isHovered
                        ? 'scale-110 border-cyan-400 shadow-cyan-500/30 bg-zinc-900'
                        : 'bg-zinc-900/80 hover:bg-zinc-850'
                    }`}
                  >
                    <div className="p-2 rounded-xl bg-zinc-950/80 border border-zinc-800">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white leading-none">{node.name}</h4>
                      <p className="text-[10px] font-mono text-zinc-400 mt-0.5">{node.category}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Dynamic Tooltip / Node Insight Card */}
        <div className="mt-8 max-w-xl mx-auto">
          {hoveredNode ? (
            <div className="p-4 rounded-xl bg-zinc-900 border border-cyan-500/40 text-center space-y-1 shadow-lg shadow-cyan-500/10 animate-fadeIn">
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
                {hoveredNode.category}
              </span>
              <h4 className="text-sm font-bold text-white">{hoveredNode.name}</h4>
              <p className="text-xs text-zinc-300">{hoveredNode.description}</p>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-zinc-900/40 border border-zinc-800/80 text-center text-xs text-zinc-500 font-mono">
              Hover over any technology node to inspect Anurag's architectural usage.
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
