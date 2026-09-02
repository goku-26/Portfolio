import React from 'react';
import { motion } from 'framer-motion';
import { skillsCategories } from '../data/skills';
import { Code2, Layout, Server, Cpu, Sparkles, Database, Wrench } from 'lucide-react';

const iconMap = {
  Layout: Layout,
  Server: Server,
  Cpu: Cpu,
  Sparkles: Sparkles,
  Database: Database,
  Wrench: Wrench
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
              <Code2 className="w-4 h-4 text-cyan-400" />
              <span>Technical Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100">
              Skills & Engineering Stack
            </h2>
          </div>
          <p className="text-xs font-mono text-zinc-400 max-w-md">
            Core technologies verified by project implementations and 6 months of industry automation experience at Kovai.co.
          </p>
        </div>

        {/* 6 Category Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsCategories.map((cat, idx) => {
            const Icon = iconMap[cat.icon] || Code2;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="p-6 rounded-2xl glass-panel border border-zinc-800 hover:border-cyan-500/30 transition-all group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-cyan-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors">
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                          skill.highlight
                            ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-500/30 font-semibold shadow-sm'
                            : 'bg-zinc-900/90 text-zinc-300 border border-zinc-800'
                        }`}
                      >
                        <span>{skill.name}</span>
                        <span className="text-[10px] opacity-60">({skill.level})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
