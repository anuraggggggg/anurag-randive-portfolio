import React from 'react';
import { Smartphone, Code, Layers, Globe, Database, Terminal, CheckCircle2, Award, Cpu } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/resumeData';

export const About: React.FC = () => {
  const coreCompetencies = [
    { name: 'Flutter & Dart', icon: Code, text: 'Building responsive cross-platform UI with clean widget architecture.' },
    { name: 'GetX & Provider', icon: Layers, text: 'State management, route controllers & dependency injection.' },
    { name: 'REST APIs & Polling', icon: Globe, text: 'Asynchronous HTTP payloads, real-time data sync & status tracking.' },
    { name: 'JSON Parsing & Data', icon: Database, text: 'Data model serialization, type safety & robust error handling.' },
    { name: 'Git & Development IDEs', icon: Terminal, text: 'Git/GitHub version control, Android Studio profiling & VS Code.' },
  ];

  return (
    <section id="about" className="py-20 relative bg-zinc-950/50 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>Developer Overview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineering Mobile Apps with Precision & Performance
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Focused on building maintainable, high-performance Flutter applications with clean architecture and reactive state management.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Developer Story & Core Stack List */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-zinc-900/60 rounded-2xl p-6 sm:p-8 border border-zinc-800 backdrop-blur-sm space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-cyan-400" />
                About Anurag Randive
              </h3>
              
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                I am a dedicated <strong className="text-cyan-400 font-semibold">Flutter Developer</strong> based in <strong className="text-white">Mumbai, India</strong>. My focus is on engineering production-ready mobile applications that deliver smooth user experiences, responsive layouts across device sizes, and stable codebase architecture.
              </p>

              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Over my professional career at companies like <strong className="text-zinc-200">Lida Group</strong> and <strong className="text-zinc-200">Runtime Solutions</strong>, I have contributed across the full mobile application development lifecycle — from initial UI/UX widget construction to REST API integration, state management setup with <span className="text-cyan-300">GetX</span> and <span className="text-cyan-300">Provider</span>, PDF report generation, payment gateway integration, and debugging existing applications to reduce crash rates.
              </p>

              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Whether refactoring an existing app codebase for long-term maintainability or building complex multi-step booking flows from scratch, I care deeply about performance optimization, eliminating unnecessary widget rebuilds, and writing clean, structured Dart code.
              </p>
            </div>

            {/* Core Competencies Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coreCompetencies.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition-all flex items-start gap-3 group"
                  >
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-zinc-200 group-hover:text-cyan-300 transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Developer Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-6 sm:p-8 border border-zinc-800/90 shadow-xl shadow-black/50 space-y-6">
              
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
                    Developer Snapshot
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">Quick Information</h3>
                </div>
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Award className="w-5 h-5" />
                </div>
              </div>

              {/* Information Rows */}
              <div className="space-y-4 text-xs sm:text-sm">
                
                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50">
                  <span className="text-zinc-400 font-medium">Role</span>
                  <span className="font-semibold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
                    {DEVELOPER_INFO.snapshot.role}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50">
                  <span className="text-zinc-400 font-medium">Location</span>
                  <span className="font-medium text-zinc-200">
                    {DEVELOPER_INFO.snapshot.location}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50">
                  <span className="text-zinc-400 font-medium">Primary Framework</span>
                  <span className="font-medium text-white flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    {DEVELOPER_INFO.snapshot.primaryFramework}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50">
                  <span className="text-zinc-400 font-medium">Language</span>
                  <span className="font-mono text-zinc-200 bg-zinc-800 px-2 py-0.5 rounded">
                    {DEVELOPER_INFO.snapshot.language}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50">
                  <span className="text-zinc-400 font-medium">State Management</span>
                  <span className="font-mono text-cyan-300 bg-zinc-800/80 px-2 py-0.5 rounded">
                    {DEVELOPER_INFO.snapshot.stateManagement}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-zinc-400 font-medium">Focus</span>
                  <span className="font-medium text-zinc-200">
                    {DEVELOPER_INFO.snapshot.focus}
                  </span>
                </div>

              </div>

              {/* Resume verified badge */}
              <div className="pt-2">
                <div className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 text-[11px] text-zinc-400 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Verified work history at <strong>Lida Group</strong> & <strong>Runtime Solutions</strong>.</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
