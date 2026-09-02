import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/experience';
import { Building2, Calendar, MapPin, CheckCircle2, ArrowRight, ShieldCheck, FileSpreadsheet, Server, Layers, Cpu, Globe, Zap, Search, Filter, FileText } from 'lucide-react';

export default function Experience() {
  const [activeTab, setActiveTab] = useState(0);
  const currentProject = experienceData.projects[activeTab];

  return (
    <section id="experience" className="py-24 relative bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title & Positioning */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span>Industry Experience</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100">
              SaaS Engineering at Kovai.co
            </h2>
          </div>
          <div className="text-xs font-mono text-zinc-400 max-w-md">
            6 months of full-time experience developing automation tooling, REST API crawlers, and QA workflows in a enterprise B2B SaaS environment.
          </div>
        </div>

        {/* Company Overview Header Card */}
        <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-zinc-800 mb-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 blur-[100px] pointer-events-none rounded-full" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Role & Company Details */}
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-950/80 text-cyan-400 border border-cyan-500/30">
                  {experienceData.periodLabel}
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {experienceData.type}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-100">
                {experienceData.role} <span className="text-cyan-400">@ {experienceData.company}</span>
              </h3>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                  {experienceData.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                  {experienceData.duration}
                </span>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed pt-2">
                {experienceData.summary}
              </p>
            </div>

            {/* Tech Stack Pills */}
            <div className="lg:col-span-4 space-y-2 lg:border-l lg:border-zinc-800 lg:pl-6">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">Stack & Methodologies:</span>
              <div className="flex flex-wrap gap-1.5">
                {experienceData.techStack.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-900 text-zinc-300 border border-zinc-800">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Experience Project Tabs Selector */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-zinc-800 pb-3">
            {experienceData.projects.map((proj, idx) => (
              <button
                key={proj.id}
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                  activeTab === idx
                    ? 'bg-cyan-500 text-zinc-950 font-bold shadow-lg shadow-cyan-500/20'
                    : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
                }`}
              >
                <span className="text-xs font-mono font-extrabold opacity-75">0{idx + 1}</span>
                <span>{proj.title}</span>
              </button>
            ))}
          </div>

          {/* Active Project Deep Dive Showcase */}
          <motion.div
            key={currentProject.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-6 sm:p-8 rounded-2xl glass-panel border border-zinc-800 space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 block mb-1">
                  {currentProject.type}
                </span>
                <h4 className="text-2xl font-bold text-zinc-100">
                  {currentProject.title}
                </h4>
                <p className="text-sm text-zinc-400 font-mono mt-0.5">
                  {currentProject.subtitle}
                </p>
              </div>
              <div className="text-xs text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-2 rounded-lg max-w-sm">
                {currentProject.description}
              </div>
            </div>

            {/* TAB 1 VISUAL: CONTENT ANALYSIS AUTOMATION PIPELINE & DASHBOARD MOCKUP */}
            {activeTab === 0 && (
              <div className="space-y-8">
                {/* Pipeline Flow */}
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-4">
                    Execution Pipeline Architecture:
                  </h5>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {currentProject.pipeline.map((item, i) => (
                      <div key={item.step} className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800/80 text-center relative group">
                        <div className="text-[10px] font-mono text-cyan-400 mb-1">{item.step}</div>
                        <div className="text-xs font-semibold text-zinc-200 group-hover:text-cyan-300 transition-colors">
                          {item.name}
                        </div>
                        {i < currentProject.pipeline.length - 1 && (
                          <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 z-10 text-zinc-600">
                            →
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content Overview Dashboard Mockup */}
                <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs font-mono font-bold text-zinc-200">
                        Document360 Audit Dashboard Mockup (Simulated View)
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400">
                      Total Indexing: {currentProject.mockupData.totalAssets.toLocaleString()} Assets
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {currentProject.mockupData.breakdown.map((item) => (
                      <div key={item.name} className="p-3 rounded-lg bg-zinc-950/80 border border-zinc-800 space-y-1">
                        <div className="text-xs font-mono text-zinc-400">{item.name}</div>
                        <div className="text-lg font-bold text-zinc-100">{item.count.toLocaleString()}</div>
                        <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full" 
                            style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                          />
                        </div>
                        <div className="text-[10px] font-mono text-zinc-500 text-right">{item.percentage}% volume</div>
                      </div>
                    ))}
                  </div>

                  {/* Public vs Private split */}
                  <div className="pt-2 flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                      Public Content: <strong>{currentProject.mockupData.privacySplit.public}</strong>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      Restricted / Private Workspace: <strong>{currentProject.mockupData.privacySplit.private}</strong>
                    </span>
                  </div>
                </div>

                {/* Key Capabilities */}
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                    Core Technical Capabilities:
                  </h5>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {currentProject.capabilities.map((cap) => (
                      <div key={cap} className="flex items-center gap-2 p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2 VISUAL: API CONTENT CRAWLER & MIGRATION ARCHITECTURE & TECH */}
            {activeTab === 1 && (
              <div className="space-y-8">
                {/* Architecture Flow */}
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-4">
                    Crawler & Migration Flow Architecture:
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                    {currentProject.architecture.map((node, i) => (
                      <div key={node.label} className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-center space-y-1 relative">
                        <div className="text-[10px] font-mono text-cyan-400">Step 0{i + 1}</div>
                        <div className="text-xs font-bold text-zinc-200">{node.label}</div>
                        <div className="text-[10px] font-mono text-zinc-500">{node.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Engineering Highlights */}
                <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-3">
                  <h5 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                    Engineering Highlights & Reliability Controls:
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {currentProject.engineeringHighlights.map((high, i) => (
                      <div key={i} className="flex items-start gap-2.5 p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80 text-xs text-zinc-300 leading-relaxed">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{high}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Detailed Tech Badges */}
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                    Technologies, QA Workflows & Methods:
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {currentProject.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 rounded-lg text-xs font-mono bg-zinc-900 text-cyan-300 border border-cyan-500/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </motion.div>
        </div>

      </div>
    </section>
  );
}
