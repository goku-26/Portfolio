import React from 'react';
import { motion } from 'framer-motion';
import { recruiterMetrics } from '../data/recruiterSnapshot';
import { ShieldCheck, Zap } from 'lucide-react';

export default function RecruiterSnapshot() {
  return (
    <section className="py-12 border-y border-zinc-800/80 bg-zinc-950/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-1">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>10-Second Executive Summary</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
              Recruiter Snapshot
            </h2>
          </div>
          <div className="text-xs font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg flex items-center gap-2 self-start sm:self-auto">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Target Roles: Full Stack Dev · Automation Engineer · Software Engineer</span>
          </div>
        </div>

        {/* 5 Compact High-Impact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {recruiterMetrics.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`p-5 rounded-xl glass-card relative group hover:-translate-y-1 transition-all ${item.borderColor}`}
            >
              <div className="space-y-2">
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-semibold tracking-wider bg-zinc-900 text-cyan-400 border border-zinc-800">
                  {item.badge}
                </span>

                <div className="text-xl font-extrabold text-zinc-100 group-hover:text-cyan-300 transition-colors">
                  {item.number}
                </div>

                <div className="text-sm font-semibold text-zinc-300">
                  {item.label}
                </div>

                <p className="text-xs text-zinc-400 leading-snug">
                  {item.subtext}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
