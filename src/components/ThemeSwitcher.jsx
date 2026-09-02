import React from 'react';
import { Palette, Check } from 'lucide-react';

export default function ThemeSwitcher({ currentTheme, onSelectTheme }) {
  const themes = [
    {
      id: 'violet',
      name: 'Cyber Violet',
      colorBg: 'bg-purple-500',
      gradient: 'from-purple-500 via-pink-500 to-cyan-400',
      label: 'Cyberpunk Violet & Fuchsia',
    },
    {
      id: 'emerald',
      name: 'Midnight Navy',
      colorBg: 'bg-sky-400',
      gradient: 'from-sky-400 via-teal-400 to-emerald-400',
      label: 'Midnight Blue & Mint Emerald',
    },
    {
      id: 'orange',
      name: 'Sunset Orange',
      colorBg: 'bg-orange-500',
      gradient: 'from-orange-500 via-amber-400 to-rose-500',
      label: 'Sunset Orange & Neon Amber',
    },
    {
      id: 'lime',
      name: 'OLED Acid Green',
      colorBg: 'bg-lime-400',
      gradient: 'from-lime-400 via-emerald-400 to-green-500',
      label: 'OLED Stealth & Acid Green',
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 p-2 rounded-2xl glass-panel border border-zinc-700/80 shadow-2xl bg-zinc-950/95 backdrop-blur-xl">
      <div className="flex items-center gap-1.5 px-3 py-1 text-xs font-mono text-zinc-300 border-r border-zinc-800 shrink-0">
        <Palette className="w-3.5 h-3.5 text-zinc-400" />
        <span className="hidden sm:inline font-semibold">Theme:</span>
      </div>

      <div className="flex items-center gap-1.5">
        {themes.map((t) => {
          const isActive = currentTheme === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onSelectTheme(t.id)}
              title={t.label}
              className={`relative flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono transition-all duration-300 ${
                isActive
                  ? 'bg-zinc-800 text-white font-bold ring-2 ring-zinc-400 shadow-md scale-105'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/80'
              }`}
            >
              <span
                className={`w-3 h-3 rounded-full bg-gradient-to-r ${t.gradient} shrink-0 shadow-sm`}
              />
              <span className="hidden md:inline">{t.name}</span>
              {isActive && <Check className="w-3 h-3 text-white shrink-0 ml-0.5" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
