import React, { useEffect } from 'react';
import { X, CheckCircle2, Layers, Cpu, Code2 } from 'lucide-react';
import { ProjectItem } from '../data/resumeData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Backdrop Click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl max-h-[90vh] rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-y-auto z-10 space-y-6 p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              {project.company}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-zinc-900 text-zinc-300 border border-zinc-800">
              {project.role}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {project.name}
          </h2>
          <p className="text-sm text-cyan-400 font-medium">
            {project.subtitle}
          </p>
        </div>

        {/* Dynamic Abstract UI Mockup Display Frame */}
        <div className="rounded-xl bg-zinc-900/90 p-4 border border-zinc-800 space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-zinc-800 pb-2">
            <span className="font-mono flex items-center gap-1.5 text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Flutter Mobile Application View
            </span>
            <span className="font-mono text-[11px]">Clean Architecture</span>
          </div>

          {/* Abstract UI representation depending on mockupType */}
          <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800/80 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-sm">{project.name} Interface</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                PROD DEPLOYED
              </span>
            </div>

            <p className="text-zinc-300 leading-relaxed">
              {project.description}
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <span key={i} className="px-2 py-0.5 text-[10px] font-mono rounded bg-zinc-900 text-zinc-300 border border-zinc-800">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
            <Code2 className="w-4 h-4" /> Technologies Used
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 rounded-lg bg-zinc-900 text-zinc-200 text-xs font-medium border border-zinc-800 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Contributions */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Key Contributions & Features
          </h3>
          <ul className="space-y-2">
            {project.highlights.map((item, index) => (
              <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technical & Architectural Highlights */}
        <div className="space-y-3 pt-2 border-t border-zinc-800/80">
          <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-semibold flex items-center gap-1.5">
            <Cpu className="w-4 h-4" /> Technical & Architectural Highlights
          </h3>
          <ul className="space-y-2">
            {project.architectureHighlights.map((arch, index) => (
              <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                <Layers className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span>{arch}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action / Close Footer */}
        <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
          <span className="text-xs text-zinc-500 font-mono">
            Source: Anurag Randive Resume
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs border border-zinc-800 transition-colors"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
};
