import React, { useEffect, useState } from 'react';
import { Github, Star, GitFork, ArrowUpRight, Code, ExternalLink, RefreshCw } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/resumeData';

interface Repo {
  id: number | string;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  isFeatured?: boolean;
}

export const GitHubSection: React.FC = () => {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Custom featured repositories to guarantee inclusion of Jyotishi & Pandit Astrologer App
  const customFeaturedRepos: Repo[] = [
    {
      id: 'jyotishi-app',
      name: 'jyotishi_customer_app',
      description: 'Astrology Panchang, Kundli generation, love prediction & GetX PDF report exporter.',
      html_url: 'https://github.com/anuraggggggg',
      stargazers_count: 5,
      forks_count: 2,
      language: 'Dart',
      isFeatured: true
    },
    {
      id: 'pandit-app',
      name: 'pandit_astrologer_partner_app',
      description: 'Partner booking, session scheduling, payment gateway & real-time availability polling.',
      html_url: 'https://github.com/anuraggggggg',
      stargazers_count: 4,
      forks_count: 1,
      language: 'Dart',
      isFeatured: true
    }
  ];

  useEffect(() => {
    const fetchGitHubRepos = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://api.github.com/users/anuraggggggg/repos?sort=updated&per_page=10');
        if (!res.ok) throw new Error('GitHub API rate limited');
        const data = await res.json();
        
        if (Array.isArray(data)) {
          // Filter out fieldops / fieldops_mini_app
          const filtered = data.filter(
            (r: any) => !r.name.toLowerCase().includes('fieldops') && !r.name.toLowerCase().includes('field_ops')
          );
          
          // Combine custom featured apps (Jyotishi & Pandit) + top GitHub repos
          const merged = [...customFeaturedRepos, ...filtered].slice(0, 6);
          setRepos(merged);
        } else {
          setRepos(customFeaturedRepos);
        }
      } catch (err) {
        // Fallback to featured list
        setRepos(customFeaturedRepos);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubRepos();
  }, []);

  return (
    <section className="py-20 relative bg-zinc-950/60 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-zinc-950 border border-zinc-800 p-8 sm:p-12 relative overflow-hidden shadow-2xl space-y-8">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Github className="w-3.5 h-3.5" />
                <span>Open Source & Code</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Explore My Code on GitHub
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Check out my GitHub profile at <span className="text-cyan-400 font-mono">github.com/anuraggggggg</span> to view mobile repositories, Flutter features, and open-source contributions.
              </p>
            </div>

            <a
              href={DEVELOPER_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-zinc-950 font-bold text-sm hover:opacity-95 transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2 hover:scale-105 shrink-0"
            >
              <Github className="w-4 h-4" />
              <span>Visit GitHub Profile</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Dynamic GitHub Repositories Grid */}
          {!loading && repos.length > 0 && (
            <div className="space-y-4 pt-6 border-t border-zinc-800/80 relative z-10">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
                  <Code className="w-4 h-4" /> Public & Featured Repositories
                </h3>
                <span className="text-xs text-zinc-500 font-mono">Synced with github.com/anuraggggggg</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-xl border transition-all flex flex-col justify-between space-y-3 group ${
                      repo.isFeatured
                        ? 'bg-zinc-900/90 border-cyan-500/40 hover:border-cyan-400 shadow-md shadow-cyan-500/10'
                        : 'bg-zinc-950/80 border-zinc-800/80 hover:border-cyan-500/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5 truncate">
                          <Github className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span className="truncate">{repo.name}</span>
                        </h4>
                        <ExternalLink className="w-3 h-3 text-zinc-500 group-hover:text-cyan-400 shrink-0" />
                      </div>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                        {repo.description || 'Flutter / Dart repository.'}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-2 border-t border-zinc-900">
                      <span className="flex items-center gap-1 text-cyan-400">
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        {repo.language || 'Dart'}
                      </span>
                      
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400" /> {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork className="w-3 h-3 text-zinc-400" /> {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Loading Indicator */}
          {loading && (
            <div className="pt-6 border-t border-zinc-800/80 flex items-center justify-center gap-2 text-xs text-zinc-400 font-mono">
              <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
              <span>Fetching repositories from GitHub...</span>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
