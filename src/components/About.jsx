import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, GraduationCap, MapPin, Building2, Calendar, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-950/80 border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-theme-accent">
              <UserCheck className="w-4 h-4 text-theme-accent" />
              <span>Professional Biography</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100">
              Full Stack Developer & Automation Engineer
            </h2>

            <div className="space-y-4 text-sm text-zinc-300 leading-relaxed font-sans">
              <p>
                I am a software engineer focused on building production-oriented full-stack web applications, enterprise API integration tooling, and AI-assisted developer workflows.
              </p>

              <p>
                During my <strong className="text-theme-accent font-semibold">6 months of full-time industry experience at Kovai.co</strong>, I worked on automation tooling and QA workflows in a B2B SaaS ecosystem. My work centered around developing Node.js REST API crawlers, auditing enterprise documentation workspaces, media extraction algorithms, and automated regression testing.
              </p>

              <p>
                Whether architecting role-based React platforms, building low-latency Socket.io messaging servers, or orchestrating prompt engineering pipelines with Google Gemini AI, I prioritize structural clarity, defensive error handling, and maintainable software engineering principles.
              </p>
            </div>

            {/* Quick Fact Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-3">
                <Building2 className="w-5 h-5 text-theme-accent shrink-0" />
                <div>
                  <div className="text-xs font-bold text-zinc-200">SaaS Industry Experience</div>
                  <div className="text-[11px] font-mono text-zinc-400">Kovai.co (March – August 2026)</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-zinc-200">Location</div>
                  <div className="text-[11px] font-mono text-zinc-400">Mettupalayam, Tamil Nadu, India</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Profile Card & Education */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Candidate Photo Card */}
            <div className="p-6 rounded-2xl glass-panel border border-zinc-800/80 flex flex-col sm:flex-row items-center gap-6 bg-zinc-950/90 shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-purple-500/10 blur-3xl rounded-full pointer-events-none" />
              <div className="relative shrink-0">
                <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-2xl overflow-hidden border-2 border-theme-accent shadow-xl transition-all duration-300 bg-zinc-900">
                  <img
                    src="/gokul_profile.png"
                    alt="Gokul P."
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-2 font-mono text-center sm:text-left">
                <div className="text-xl font-extrabold text-zinc-100 font-sans tracking-tight">
                  Gokul P.
                </div>
                <div className="text-xs text-theme-accent font-semibold">
                  Full Stack Developer · Automation Engineer
                </div>
                <div className="text-xs text-zinc-400">
                  6 Months SaaS Industry Experience @ Kovai.co
                </div>
                <div className="text-xs text-emerald-400 flex items-center justify-center sm:justify-start gap-2 pt-1 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Available for Full-time Roles</span>
                </div>
              </div>
            </div>

            {/* Education Card */}
            <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-zinc-800 space-y-6 relative bg-zinc-950">
              
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-5 h-5 text-theme-accent" />
                  <h3 className="text-lg font-bold text-zinc-100">Education</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold theme-badge">
                  2022 — 2026
                </span>
              </div>

              <div className="space-y-3">
                <h4 className="text-xl font-bold text-zinc-100">
                  B.Tech – Computer Technology
                </h4>

                <div className="text-sm font-semibold text-theme-accent">
                  Bannari Amman Institute of Technology
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-zinc-400 pt-2 border-t border-zinc-800/80">
                  <span>Graduation Year: <strong>2026</strong></span>
                  <span>CGPA: <strong className="text-zinc-200">7.69 / 10.0</strong></span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">Core Academics & Training:</span>
                <div className="flex flex-wrap gap-1.5">
                  {["Data Structures", "Algorithms", "Database Management", "Web Technologies", "Software Engineering", "Operating Systems"].map((sub) => (
                    <span key={sub} className="px-2.5 py-1 rounded text-xs font-mono bg-zinc-900 text-zinc-300 border border-zinc-800">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
