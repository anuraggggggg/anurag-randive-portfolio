import React from 'react';
import { Code2, Cpu, Globe, Wrench, Users, Check, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/resumeData';

export const Skills: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Code2': return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-blue-400" />;
      case 'Globe': return <Globe className="w-5 h-5 text-purple-400" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-emerald-400" />;
      case 'Users': return <Users className="w-5 h-5 text-amber-400" />;
      default: return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & Expertise
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Professional skill matrix built through real-world mobile app shipping and production debugging.
          </p>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 space-y-5 hover:border-zinc-700 transition-all duration-300 backdrop-blur-sm group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
                <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 group-hover:scale-110 transition-transform">
                  {getIcon(cat.iconName)}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {cat.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/80 hover:border-cyan-500/30 transition-all space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-cyan-400" />
                        {skill.name}
                      </span>
                      {skill.tag && (
                        <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-zinc-900 text-cyan-300 border border-zinc-800">
                          {skill.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-400 pl-5 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
