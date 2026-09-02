import React from 'react';
import { motion } from 'framer-motion';
import { mindsetSteps } from '../data/mindset';
import { Compass, Layers, Code2, CheckCircle2, Bug, TrendingUp, Cpu } from 'lucide-react';

const iconMap = {
  Compass: Compass,
  Layers: Layers,
  Code2: Code2,
  CheckCircle2: CheckCircle2,
  Bug: Bug,
  TrendingUp: TrendingUp
};

export default function Mindset() {
  return (
    <section id="mindset" className="py-24 relative bg-zinc-950/80 border-t border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Engineering Philosophy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100">
              How I Build
            </h2>
          </div>
          <p className="text-xs font-mono text-zinc-400 max-w-md">
            Systematic approach to software development focused on correctness, maintainability, and root-cause problem solving.
          </p>
        </div>

        {/* 6 Engineering Principles Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mindsetSteps.map((step, idx) => {
            const Icon = iconMap[step.icon] || Compass;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="p-6 rounded-2xl glass-panel border border-zinc-800 hover:border-cyan-500/40 transition-all group relative overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-extrabold font-mono text-zinc-700 group-hover:text-cyan-400 transition-colors">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors">
                  {step.title}
                </h3>
                <div className="text-xs font-mono text-cyan-400/90 mb-2">
                  {step.subtitle}
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
