import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, FileDown, Send, ArrowUpRight, MessageSquare } from 'lucide-react';

export default function Contact({ openResumeModal }) {
  return (
    <section id="contact" className="py-24 relative bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-zinc-800 relative overflow-hidden bg-zinc-950/90 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[130px] pointer-events-none rounded-full" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 blur-[130px] pointer-events-none rounded-full" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left CTA Info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-cyan-400">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Get In Touch</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-100 leading-tight">
                Let's build something <span className="text-gradient-cyan">useful.</span>
              </h2>

              <p className="text-base text-zinc-400 leading-relaxed max-w-xl font-sans">
                I'm open to full-time engineering opportunities in <strong className="text-zinc-200">Full Stack Development, React, Node.js, Software Engineering, and Automation Engineering</strong>.
              </p>

              {/* Direct Mail & Phone Quick Cards */}
              <div className="space-y-3 pt-2">
                <a
                  href="mailto:gokul.ct22@bitsathy.ac.in"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-cyan-500/40 transition-all group max-w-md"
                >
                  <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 group-hover:scale-105 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <div className="text-[10px] font-mono text-zinc-500">Primary Institutional Email</div>
                    <div className="text-sm font-semibold text-zinc-200 group-hover:text-cyan-300 transition-colors">
                      gokul.ct22@bitsathy.ac.in
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 ml-auto" />
                </a>

                <a
                  href="mailto:gokulp2608@gmail.com"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-cyan-500/40 transition-all group max-w-md"
                >
                  <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 group-hover:scale-105 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <div className="text-[10px] font-mono text-zinc-500">Personal Email</div>
                    <div className="text-sm font-semibold text-zinc-200 group-hover:text-cyan-300 transition-colors">
                      gokulp2608@gmail.com
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 ml-auto" />
                </a>

                <a
                  href="tel:9342485267"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-cyan-500/40 transition-all group max-w-md"
                >
                  <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:scale-105 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-500">Mobile Phone</div>
                    <div className="text-sm font-semibold text-zinc-200 group-hover:text-cyan-300 transition-colors font-mono">
                      +91 9342485267
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 ml-auto" />
                </a>
              </div>
            </div>

            {/* Right Action Column */}
            <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-zinc-800 lg:pl-10">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">Quick Actions:</span>

              <a
                href="mailto:gokul.ct22@bitsathy.ac.in"
                className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-sm transition-all shadow-xl shadow-cyan-500/25"
              >
                <Send className="w-4 h-4" />
                <span>Send Email directly</span>
              </a>

              <a
                href="https://linkedin.com/in/gokul-p-a85478286"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-sm font-semibold transition-all hover:text-cyan-300"
              >
                <Linkedin className="w-4 h-4 text-cyan-400" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
              </a>

              <a
                href="https://github.com/goku-26"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-sm font-semibold transition-all hover:text-cyan-300"
              >
                <Github className="w-4 h-4 text-zinc-300" />
                <span>Follow on GitHub (@goku-26)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
              </a>

              <button
                onClick={openResumeModal}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-500/40 text-sm font-bold transition-all"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Executive Resume</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
