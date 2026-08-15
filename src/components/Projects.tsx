import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Smartphone } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/resumeData';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-20 relative bg-zinc-950/40 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Featured Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Production Mobile Applications
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Real-world Flutter apps built with reactive state management, REST API integration, and clean architecture.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-2xl bg-zinc-900/70 border border-zinc-800/80 hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-500/10 cursor-pointer overflow-hidden backdrop-blur-sm"
            >
              {/* Subtle Card Background Glow */}
              <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-br ${project.colorGradient} rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              <div className="space-y-4 relative z-10">
                {/* Top Badge & Action Arrow */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-zinc-800 text-cyan-300 border border-zinc-700">
                    {project.company}
                  </span>
                  
                  <div className="w-8 h-8 rounded-lg bg-zinc-800/80 group-hover:bg-cyan-500 group-hover:text-zinc-950 text-zinc-400 flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 line-clamp-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Highlights Summary */}
                <div className="space-y-1.5 pt-2 border-t border-zinc-800/60 text-xs">
                  {project.highlights.slice(0, 2).map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-zinc-400 line-clamp-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="text-[11px] truncate">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Chips */}
              <div className="pt-6 relative z-10 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-950 text-zinc-300 border border-zinc-800 group-hover:border-cyan-500/30 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-950 text-zinc-400 border border-zinc-800">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                <div className="text-[11px] font-mono text-cyan-400 group-hover:underline flex items-center justify-end gap-1">
                  <span>View Project Details</span>
                  <span>→</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
