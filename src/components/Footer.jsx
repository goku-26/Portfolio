import React from 'react';
import { Github, Linkedin, Code2, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 bg-zinc-950 border-t border-zinc-900 text-zinc-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand */}
          <div className="text-center md:text-left space-y-1">
            <div className="text-base font-extrabold tracking-tight text-zinc-100 font-sans">
              GOKUL P.
            </div>
            <div className="text-xs text-zinc-400">
              Full Stack Developer · Automation Engineer
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 text-zinc-400">
            <a
              href="https://github.com/goku-26"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Github className="w-4 h-4 text-zinc-300" />
              <span>GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/gokul-p-a85478286"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-4 h-4 text-zinc-300" />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://leetcode.com/u/GOKUL_2608/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Code2 className="w-4 h-4 text-amber-400" />
              <span>LeetCode</span>
            </a>

            <a
              href="mailto:gokul.ct22@bitsathy.ac.in"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4 text-zinc-300" />
              <span>Email</span>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-zinc-500 text-[11px] text-center md:text-right">
            © 2026 Gokul P. Built with React & Tailwind CSS.
          </div>

        </div>
      </div>
    </footer>
  );
}
