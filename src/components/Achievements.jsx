import React from 'react';
import { motion } from 'framer-motion';
import { achievementsData } from '../data/achievements';
import { Trophy, FileSpreadsheet, MapPin, Calendar, Award } from 'lucide-react';

const iconMap = {
  Trophy: Trophy,
  FileSpreadsheet: FileSpreadsheet
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>Honors & Recognitions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100">
              Key Achievements
            </h2>
          </div>
          <p className="text-xs font-mono text-zinc-400 max-w-md">
            National finalist recognition and peer-reviewed conference paper presentations.
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievementsData.map((item, idx) => {
            const Icon = iconMap[item.icon] || Trophy;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 sm:p-8 rounded-2xl glass-panel border border-zinc-800 hover:border-cyan-500/40 transition-all group space-y-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-zinc-900 text-cyan-400 border border-zinc-800">
                        {item.badge}
                      </span>
                      <h3 className="text-xl font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors mt-1">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    {item.location}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                    {item.year}
                  </span>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {item.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-zinc-800/80">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
