import React from 'react';
import { MapPin, ArrowUpRight, Github, FileText, Mail, Smartphone } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/resumeData';
import { FlutterHeroVisual } from './FlutterHeroVisual';

export const Hero: React.FC = () => {
  const handleScroll = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      
      {/* Top Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-cyan-500/10 via-blue-500/10 to-purple-500/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Badges */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5 shadow-sm">
                <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                {DEVELOPER_INFO.title}
              </span>

              <span className="px-3 py-1 rounded-full text-xs font-medium bg-zinc-900/90 text-zinc-300 border border-zinc-800 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                {DEVELOPER_INFO.location}
              </span>

              <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for Mobile Engineering Roles
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Building fast, scalable{' '}
              <span className="text-gradient-accent">mobile experiences</span>{' '}
              with Flutter.
            </h1>

            {/* Subheadline / Intro */}
            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              I’m <strong className="text-zinc-200 font-semibold">{DEVELOPER_INFO.name}</strong>, a dedicated Flutter Developer based in Mumbai, India. I specialize in architecting production-ready Android and iOS applications with reactive state management (<span className="text-cyan-400">GetX</span> & <span className="text-cyan-400">Provider</span>), robust REST APIs, real-time data synchronization, and maintainable clean code.
            </p>

            {/* Key Skill Highlights Pills */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-mono text-zinc-400">
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800">Flutter & Dart</span>
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800">GetX & Provider</span>
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800">RESTful APIs & Polling</span>
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800">PDF Generation & Payments</span>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              {/* View Projects */}
              <button
                onClick={() => handleScroll('#projects')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-zinc-950 font-semibold text-sm hover:opacity-95 transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2 hover:scale-[1.02] active:scale-95"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {/* GitHub */}
              <a
                href={DEVELOPER_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-medium text-sm border border-zinc-800 hover:border-zinc-700 transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-95"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Profile</span>
              </a>

              {/* Contact Me */}
              <button
                onClick={() => handleScroll('#contact')}
                className="px-5 py-3 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 font-medium text-sm border border-zinc-800 transition-all flex items-center gap-2 hover:text-white"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </button>

              {/* Download Resume / View Resume Direct */}
              <a
                href={`mailto:${DEVELOPER_INFO.email}?subject=Resume Request - Anurag Randive`}
                className="px-4 py-3 rounded-xl text-zinc-400 hover:text-cyan-400 text-xs font-mono transition-colors flex items-center gap-1.5 border border-dashed border-zinc-800 hover:border-cyan-500/50"
                title="Contact to request full resume PDF"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Request Resume</span>
              </a>
            </div>

            {/* Quick Developer Stats / Trust Banner */}
            <div className="pt-6 border-t border-zinc-800/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
              <div>
                <div className="text-xl sm:text-2xl font-bold text-white font-mono">6+</div>
                <div className="text-xs text-zinc-400">Production Apps</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-cyan-400 font-mono">GetX & Provider</div>
                <div className="text-xs text-zinc-400">State Architecture</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-white font-mono">REST & Realtime</div>
                <div className="text-xs text-zinc-400">API Integration</div>
              </div>
            </div>

          </div>

          {/* Right Interactive Visual */}
          <div className="lg:col-span-5">
            <FlutterHeroVisual />
          </div>

        </div>
      </div>
    </section>
  );
};
