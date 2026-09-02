import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, ExternalLink, Code2, RefreshCw } from 'lucide-react';

export default function GitHubSection() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  const fallbackRepos = [
    {
      id: 1,
      name: "Faculty-LMS-Upgradation",
      description: "Full-stack faculty management platform with role-based access, AI quiz generation (Gemini API), and Recharts performance analytics.",
      html_url: "https://github.com/goku-26/Faculty-LMS-Upgradation",
      language: "JavaScript",
      stargazers_count: 5,
      forks_count: 2
    },
    {
      id: 2,
      name: "Real-Time-Chat-App",
      description: "Real-time bi-directional messaging platform engineered with MERN, Socket.io WebSockets, and JWT authorization.",
      html_url: "https://github.com/goku-26/Real-Time-Chat-App",
      language: "JavaScript",
      stargazers_count: 4,
      forks_count: 1
    },
    {
      id: 3,
      name: "Student-Course-Registration",
      description: "Multi-role academic enrollment portal with Google OAuth 2.0 single sign-on, atomic database updates, and department admin tools.",
      html_url: "https://github.com/goku-26/Student-Course-Registration",
      language: "JavaScript",
      stargazers_count: 3,
      forks_count: 1
    }
  ];

  useEffect(() => {
    async function fetchRepos() {
      try {
        const response = await fetch('https://api.github.com/users/goku-26/repos?sort=updated&per_page=6');
        if (!response.ok) throw new Error('GitHub API limits reached');
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data.slice(0, 6));
          setIsFallback(false);
        } else {
          setRepos(fallbackRepos);
          setIsFallback(true);
        }
      } catch (err) {
        setRepos(fallbackRepos);
        setIsFallback(true);
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, []);

  return (
    <section className="py-20 bg-zinc-950/90 border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1">
              <Github className="w-4 h-4 text-cyan-400" />
              <span>Version Control & Open Source</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
              Code, Experiments & Open Source
            </h2>
          </div>

          <a
            href="https://github.com/goku-26"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-mono text-cyan-300 transition-colors self-start sm:self-auto"
          >
            <span>View @goku-26 on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Loading state */}
        {loading ? (
          <div className="flex items-center justify-center py-12 text-xs font-mono text-zinc-500 gap-2">
            <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
            <span>Fetching public repositories from GitHub REST API...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo, idx) => (
              <motion.a
                key={repo.id || repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="p-5 rounded-xl glass-card border border-zinc-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-zinc-200 group-hover:text-cyan-300 transition-colors">
                      <Code2 className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="truncate">{repo.name}</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-cyan-400 transition-colors shrink-0" />
                  </div>

                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed font-mono">
                    {repo.description || "Public software repository for full-stack engineering and automation applications."}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 mt-3 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                    <span>{repo.language || "JavaScript"}</span>
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400" />
                      {repo.stargazers_count || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3 text-zinc-400" />
                      {repo.forks_count || 0}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
