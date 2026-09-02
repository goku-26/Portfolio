import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileDown, ExternalLink, CheckCircle2, User, Building2, GraduationCap, Briefcase } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl glass-panel rounded-2xl border border-zinc-800 shadow-2xl bg-zinc-950 overflow-hidden flex flex-col z-10 my-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800 bg-zinc-900/80">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <FileDown className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-100">
                  Gokul P. — Executive Resume
                </h3>
                <p className="text-xs font-mono text-cyan-400">
                  Full Stack Developer & Automation Engineer
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content summary inside modal */}
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[70vh] font-sans">
            
            {/* Quick summary header */}
            <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-zinc-200 uppercase">
                  Candidate Overview
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded">
                  6 Months Industry Experience
                </span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed font-mono">
                B.Tech in Computer Technology (2022–2026) with 6 months of hands-on automation engineering experience at Kovai.co. Proficient in React, Node.js, Python, REST APIs, Web Scraping, Gemini AI, and MongoDB.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Key Credentials Included in Resume:
              </h4>

              <div className="space-y-2 text-xs font-mono text-zinc-300">
                <div className="flex items-start gap-2.5 p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                  <Briefcase className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-zinc-100">Kovai.co — Automation Engineer (6 Months)</strong>
                    <div className="text-[11px] text-zinc-400">Content Analysis Automation & Enterprise API Crawler Migration</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                  <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-zinc-100">B.Tech Computer Technology — Bannari Amman Inst. of Tech</strong>
                    <div className="text-[11px] text-zinc-400">2022–2026 | CGPA: 7.69</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-zinc-100">L&T Techgium 8th Edition Finalist (2025)</strong>
                    <div className="text-[11px] text-zinc-400">National engineering finalist presentation in Bangalore</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 border-t border-zinc-800 bg-zinc-900/80">
            <a
              href="/Gokul_P_Resume.pdf"
              download="Gokul_P_Resume.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/20"
            >
              <FileDown className="w-4 h-4" />
              <span>Download PDF Resume</span>
            </a>

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold"
            >
              Close Window
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
