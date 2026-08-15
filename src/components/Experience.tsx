import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, Layers, CheckCircle2, Building2 } from 'lucide-react';
import { EXPERIENCES } from '../data/resumeData';

export const Experience: React.FC = () => {
  // Store expanded state per experience ID. Default first item expanded.
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'lida-group': true,
    'runtime-solutions': true,
    'oxstren': false,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Work Experience
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Verified mobile engineering history across production Flutter applications and technical operations.
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Central Line */}
          <div className="absolute left-4 sm:left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500/50 to-zinc-800" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, index) => {
              const isExpanded = !!expandedIds[exp.id];

              return (
                <div key={exp.id} className="relative pl-10 sm:pl-20">
                  
                  {/* Timeline Dot Node */}
                  <div className={`absolute left-2.5 sm:left-[27px] top-6 -translate-x-1/2 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                    index === 0
                      ? 'bg-cyan-400 border-cyan-300 shadow-md shadow-cyan-500/50 ring-4 ring-cyan-500/20'
                      : 'bg-zinc-900 border-cyan-500/60 hover:bg-cyan-400'
                  }`} />

                  {/* Experience Card */}
                  <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700/80 transition-all duration-300 shadow-xl overflow-hidden backdrop-blur-md">
                    
                    {/* Card Header (Click to expand/collapse) */}
                    <div
                      onClick={() => toggleExpand(exp.id)}
                      className="p-5 sm:p-6 cursor-pointer select-none flex items-start justify-between gap-4 hover:bg-zinc-850/50 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-cyan-400" />
                            {exp.company}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                            {exp.role}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 pt-1">
                          <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
                            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Expand / Collapse Button Indicator */}
                      <button
                        className="p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                        aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                      >
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>

                    {/* Associated Projects Badge Bar (if available) */}
                    {exp.projects && exp.projects.length > 0 && (
                      <div className="px-6 py-2 bg-zinc-950/70 border-t border-b border-zinc-800/80 flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-zinc-500 font-mono text-[11px] uppercase tracking-wider flex items-center gap-1">
                          <Layers className="w-3 h-3 text-cyan-400" /> Projects:
                        </span>
                        {exp.projects.map((proj, pIdx) => (
                          <span
                            key={pIdx}
                            className="px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium text-[11px]"
                          >
                            {proj}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Expandable Body */}
                    {isExpanded && (
                      <div className="p-6 pt-4 border-t border-zinc-800/50 space-y-4 animate-fadeIn">
                        {exp.description && (
                          <p className="text-sm text-zinc-300 font-normal leading-relaxed">
                            {exp.description}
                          </p>
                        )}

                        <div className="space-y-2.5">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                            Key Responsibilities & Achievements
                          </h4>
                          <ul className="space-y-2">
                            {exp.highlights.map((highlight, hIdx) => (
                              <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
