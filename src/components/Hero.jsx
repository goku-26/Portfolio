import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileDown, Github, Linkedin, Code2, Cpu, Database, Server, Sparkles, Layers } from 'lucide-react';

export default function Hero({ openResumeModal }) {
  const architectureNodes = [
    { title: "React UI", icon: Layers, tech: "Frontend", color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10" },
    { title: "Node.js", icon: Server, tech: "Backend Runtime", color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" },
    { title: "REST APIs", icon: Code2, tech: "Axios & Routing", color: "text-blue-400 border-blue-500/30 bg-blue-500/10" },
    { title: "MongoDB", icon: Database, tech: "Data Store", color: "text-teal-400 border-teal-500/30 bg-teal-500/10" },
    { title: "Automation & AI", icon: Cpu, tech: "Document360 / Gemini", color: "text-purple-400 border-purple-500/30 bg-purple-500/10" }
  ];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Subtle Radial Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-purple-600/10 dark:bg-purple-500/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-pink-500/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column — Text & Positioning */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Candidate Profile Photo & Eyebrow Tag */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6">
              <div className="relative group shrink-0">
                {/* Glowing backdrop aura */}
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 rounded-3xl blur-md opacity-40 group-hover:opacity-75 transition duration-500" />
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-theme-accent shadow-2xl transition-all duration-300 bg-zinc-900">
                  <img
                    src="/gokul_profile.png"
                    alt="Gokul P. - Full Stack Developer & Automation Engineer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-full bg-zinc-950 border border-emerald-500/50 shadow-lg flex items-center gap-1.5 z-10">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-mono font-semibold text-emerald-400 uppercase tracking-wider">Available</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full theme-badge text-xs font-mono tracking-wider uppercase shadow-inner">
                  <Sparkles className="w-3.5 h-3.5 text-theme-accent" />
                  <span>Full Stack Developer · Automation Engineer</span>
                </div>
                <div className="text-sm font-mono text-zinc-400 flex items-center gap-2 pt-0.5">
                  <span className="text-zinc-100 font-bold text-base">Gokul P.</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-300">Tamil Nadu, India</span>
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-100 leading-[1.1]">
              I build software that <br className="hidden sm:inline" />
              <span className="text-gradient-theme">solves real problems.</span>
            </h1>

            {/* Industry Experience Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-zinc-900/80 border border-theme-accent/30 text-xs font-mono font-semibold text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-theme-accent">6 MONTHS INDUSTRY EXPERIENCE</span>
              <span className="text-zinc-500">•</span>
              <span className="text-zinc-300">KOVAI.CO (B2B SaaS)</span>
            </div>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              I build production-oriented web applications, API-driven automation systems, and AI-powered developer experiences using <strong className="text-zinc-200 font-semibold">React, Node.js, Python, MongoDB</strong>, and modern web technologies.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl theme-btn-primary text-sm transition-all"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={openResumeModal}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-200 font-semibold text-sm transition-all"
              >
                <FileDown className="w-4 h-4 text-theme-accent" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links & Quick Contact */}
            <div className="pt-4 flex items-center gap-6 border-t border-zinc-900">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Connect:</span>
              
              <a
                href="https://github.com/goku-26"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-cyan-400 transition-colors"
              >
                <Github className="w-4 h-4 text-zinc-300" />
                <span>GitHub</span>
              </a>

              <a
                href="https://linkedin.com/in/gokul-p-a85478286"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-zinc-300" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://leetcode.com/u/GOKUL_2608/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-cyan-400 transition-colors"
              >
                <Code2 className="w-4 h-4 text-amber-400" />
                <span>LeetCode</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column — Sophisticated Engineering Architecture Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="dark-terminal p-6 sm:p-8 rounded-2xl relative border border-zinc-800/80 shadow-2xl bg-zinc-950/90 backdrop-blur-xl">
              
              {/* Header bar of visual */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-800/80 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                  <span className="text-zinc-500 ml-2">system_architecture.sys</span>
                </div>
                <span className="text-theme-accent font-semibold">ACTIVE</span>
              </div>

              {/* Stack Architecture Flow Pipeline */}
              <div className="space-y-3 relative">
                {/* Visual Data Line connecting items */}
                <div className="absolute left-[27px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-cyan-500 opacity-40 pointer-events-none" />

                {architectureNodes.map((node, index) => {
                  const Icon = node.icon;
                  return (
                    <motion.div
                      key={node.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/90 border border-zinc-800/80 hover:border-theme-accent/40 transition-all group relative z-10"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`p-2 rounded-lg border ${node.color} group-hover:scale-110 transition-transform`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-zinc-200 group-hover:text-theme-accent transition-colors">
                            {node.title}
                          </div>
                          <div className="text-[11px] text-zinc-500 font-mono">
                            {node.tech}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-[10px]">
                        <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                          {index === 0 ? "UI Engine" : index === 1 ? "REST Controller" : index === 2 ? "HTTP Client" : index === 3 ? "Schema Index" : "AI / Worker"}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Live Status Footer */}
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between font-mono text-[11px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Pipeline Latency: &lt;15ms</span>
                </div>
                <span className="text-zinc-500">B2B SaaS Ready</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
