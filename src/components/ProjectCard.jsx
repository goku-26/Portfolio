import React from 'react';
import { Github, ExternalLink, BookOpen, Layers, ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, onOpenCaseStudy }) {
  return (
    <div className="rounded-2xl glass-panel border border-zinc-800 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden group bg-zinc-950/80">
      
      {/* Top Header & Numbering */}
      <div className="p-6 sm:p-7 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-3xl font-extrabold font-mono text-zinc-700 group-hover:text-cyan-400 transition-colors">
            {project.number}
          </span>
          <div className="flex items-center gap-1.5">
            {project.badges.map((b) => (
              <span key={b} className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-900 text-cyan-400 border border-zinc-800">
                {b}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-cyan-400/90 mt-1">
            {project.tagline}
          </p>
        </div>

        <p className="text-sm text-zinc-400 leading-relaxed">
          {project.shortDescription}
        </p>

        {/* Architecture Flow Preview Card Component */}
        <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800/80 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>System Stack Flow</span>
            </span>
            <span className="text-[10px] text-zinc-400">Modular Pipeline</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            {project.cardArchitecture.map((arch) => (
              <div key={arch.name} className="p-2 rounded bg-zinc-950 border border-zinc-800 text-center">
                <div className="text-xs font-semibold text-zinc-200 truncate">{arch.name}</div>
                <div className="text-[9px] font-mono text-zinc-500">{arch.type}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.stack.map((tech) => (
            <span key={tech} className="px-2.5 py-1 rounded text-xs font-mono bg-zinc-900 text-zinc-300 border border-zinc-800">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="p-6 sm:p-7 pt-0 border-t border-zinc-800/60 mt-4 flex items-center justify-between gap-3">
        <button
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs transition-all shadow-md shadow-cyan-500/20"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>View Case Study</span>
        </button>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-xs font-semibold transition-all hover:text-cyan-300"
        >
          <Github className="w-4 h-4" />
          <span>Source Code</span>
          <ArrowUpRight className="w-3 h-3 text-zinc-500" />
        </a>
      </div>

    </div>
  );
}
