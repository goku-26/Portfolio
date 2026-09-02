import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Cpu, CheckCircle2, ShieldAlert, Layers, Sparkles, Zap, ArrowRight } from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  if (!project) return null;

  const { caseStudy } = project;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
        
        {/* Backdrop overlay click */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] glass-panel rounded-2xl border border-zinc-800 shadow-2xl bg-zinc-950 overflow-hidden flex flex-col z-10 my-8"
        >
          
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800 bg-zinc-900/80 shrink-0">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-mono font-bold text-sm">
                {project.number}
              </span>
              <div>
                <h3 className="text-xl font-bold text-zinc-100">
                  {project.title} — Case Study
                </h3>
                <p className="text-xs font-mono text-cyan-400">
                  {project.tagline}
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

          {/* Modal Scrollable Body */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto custom-scrollbar">
            
            {/* 1. Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4" />
                  <span>The Problem</span>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {caseStudy.problem}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>The Engineering Solution</span>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>
            </div>

            {/* 2. System Architecture Flow */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                <span>System Architecture Diagram</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {caseStudy.architectureVisual.map((node) => (
                  <div key={node.step} className="p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-1.5">
                    <div className="text-[10px] font-mono text-cyan-400 font-bold">Step {node.step}</div>
                    <div className="text-xs font-bold text-zinc-200">{node.title}</div>
                    <div className="text-[11px] text-zinc-400 leading-normal">{node.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Specific Flow: Gemini AI / Socket.io / OAuth Flow */}
            {caseStudy.aiFlow && (
              <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-purple-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Google Gemini AI Prompt & Parsing Pipeline</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                  {caseStudy.aiFlow.map((step, idx) => (
                    <div key={step.label} className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 space-y-1">
                      <div className="text-[10px] font-mono text-zinc-500">0{idx + 1}. {step.label}</div>
                      <div className="text-xs text-zinc-300 leading-snug">{step.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {caseStudy.socketFlow && (
              <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  <span>Socket.io Low-Latency Event Flow</span>
                </h4>
                <div className="space-y-2">
                  {caseStudy.socketFlow.map((flow) => (
                    <div key={flow.event} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800 gap-2 text-xs font-mono">
                      <span className="text-cyan-400 font-bold">{flow.event}</span>
                      <span className="text-zinc-500">{flow.direction}</span>
                      <span className="text-zinc-300">{flow.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Technical Challenges & Engineering Trade-offs */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Key Engineering Challenges & Defenses:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {caseStudy.challenges.map((chal) => (
                  <div key={chal.title} className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2">
                    <h5 className="text-sm font-bold text-zinc-200">{chal.title}</h5>
                    <p className="text-xs text-zinc-400 leading-relaxed">{chal.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Key Features & Tech Stack */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Implemented Engineering Features:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {caseStudy.keyFeatures.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. Outcome */}
            <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-200">
              <span className="font-bold text-cyan-400 uppercase tracking-wider block mb-1">Qualitative Engineering Outcome:</span>
              {caseStudy.outcome}
            </div>

          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-zinc-800 bg-zinc-900/80 shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs transition-all"
            >
              <Github className="w-4 h-4" />
              <span>Inspect Source Code on GitHub</span>
            </a>

            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold"
            >
              Close Case Study
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
