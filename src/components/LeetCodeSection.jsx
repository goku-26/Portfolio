import React from 'react';
import { motion } from 'framer-motion';
import { Code2, ExternalLink, Brain, CheckCircle2 } from 'lucide-react';

export default function LeetCodeSection() {
  return (
    <section className="py-16 bg-zinc-950 border-t border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
              <Brain className="w-4 h-4 text-amber-400" />
              <span>Algorithmic Problem Solving</span>
            </div>
            
            <h3 className="text-2xl font-bold text-zinc-100">
              LeetCode & Data Structures Competency
            </h3>

            <p className="text-sm text-zinc-400 leading-relaxed font-mono">
              Consistently refining data structures, algorithm efficiency, dynamic programming, and complexity optimization techniques.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-1 text-xs font-mono text-zinc-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                Arrays & Strings
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                Hash Maps & Sets
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                Recursion & Trees
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                Time Complexity Analysis
              </span>
            </div>
          </div>

          <a
            href="https://leetcode.com/u/GOKUL_2608/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono text-xs font-semibold transition-all hover:scale-105 shrink-0"
          >
            <Code2 className="w-4 h-4 text-amber-400" />
            <span>View LeetCode Profile (@GOKUL_2608)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
