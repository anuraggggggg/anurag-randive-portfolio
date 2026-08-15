import React from 'react';
import { GraduationCap, Award, Calendar, CheckCircle2, Star, BookOpen } from 'lucide-react';
import { EDUCATION_LIST, CERTIFICATIONS } from '../data/resumeData';

export const EducationCerts: React.FC = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & Certifications
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Formal Computer Engineering education and specialized professional Flutter training.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Education Timeline (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <h3 className="text-xl font-bold text-white">Academic Qualifications</h3>
            </div>

            <div className="space-y-4">
              {EDUCATION_LIST.map((edu, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-zinc-900/70 border border-zinc-800 hover:border-cyan-500/40 p-6 space-y-3 transition-all duration-300 backdrop-blur-sm group"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {edu.degree}
                      </h4>
                      <p className="text-xs text-zinc-400 font-medium mt-0.5">
                        {edu.institution}
                      </p>
                    </div>

                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold">
                      {edu.score}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 pt-2 border-t border-zinc-800/60">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications (Right 5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-purple-400" />
              <h3 className="text-xl font-bold text-white">Professional Certification</h3>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-gradient-to-b from-zinc-900 via-zinc-900/90 to-zinc-950 border border-purple-500/30 p-6 space-y-4 shadow-xl shadow-purple-500/5 relative overflow-hidden group hover:border-purple-500/60 transition-all duration-300"
                >
                  {/* Subtle top right badge ribbon */}
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-600 to-indigo-600 px-4 py-1 rounded-bl-xl text-[10px] font-mono text-white uppercase tracking-wider font-bold shadow-md">
                    VERIFIED CERTIFICATE
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                      <Star className="w-6 h-6 fill-purple-400/20" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">{cert.title}</h4>
                      <p className="text-xs text-purple-300 font-mono mt-0.5">{cert.issuer}</p>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                      <CheckCircle2 className="w-4 h-4" /> Certification Completed
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      Mobile Engineering
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Resume Guarantee Banner */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-xs text-zinc-400 space-y-1">
              <div className="font-semibold text-zinc-200 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                Resume Integrity Guaranteed
              </div>
              <p className="text-[11px]">
                All grades, institutions, and dates match Anurag Randive's verified credentials.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
