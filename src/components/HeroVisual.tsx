import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sliders, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Terminal, 
  Activity,
  ArrowRight
} from 'lucide-react';

export const HeroVisual: React.FC = () => {
  const [activeTheme, setActiveTheme] = useState<'violet' | 'cyan' | 'emerald'>('violet');
  const [activeRadius, setActiveRadius] = useState<'rounded-lg' | 'rounded-2xl' | 'rounded-full'>('rounded-xl' as any);
  const [buttonPressed, setButtonPressed] = useState(false);

  const themeColors = {
    violet: {
      accent: '#8B5CF6',
      badge: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
      button: 'bg-violet-600 hover:bg-violet-500 text-white shadow-violet-600/30',
      glow: 'shadow-violet-500/20'
    },
    cyan: {
      accent: '#06B6D4',
      badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
      button: 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-600/30',
      glow: 'shadow-cyan-500/20'
    },
    emerald: {
      accent: '#10B981',
      badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      button: 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30',
      glow: 'shadow-emerald-500/20'
    }
  };

  const current = themeColors[activeTheme];

  return (
    <div className="relative w-full max-w-lg lg:max-w-none mx-auto select-none">
      {/* Ambient background glows */}
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container Deck */}
      <div className="relative space-y-4">
        {/* Top Floating Card: TypeScript Component Code Snippet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl bg-[#111622]/90 border border-white/10 p-4 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
              <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-violet-400" />
                <span>EligibilityEngine.tsx</span>
              </span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/10 text-violet-300 border border-violet-500/20">
              TypeScript Strict
            </span>
          </div>

          <div className="font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
            <p className="text-slate-500">// Demandbase-inspired typed UI contract</p>
            <p>
              <span className="text-violet-400">interface</span>{' '}
              <span className="text-amber-300">ScholarshipCandidate</span> {'{'}
            </p>
            <p className="pl-4">
              <span className="text-slate-300">studentId</span>: <span className="text-cyan-400">string</span>;
            </p>
            <p className="pl-4">
              <span className="text-slate-300">academicIndex</span>: <span className="text-cyan-400">number</span>;
            </p>
            <p className="pl-4">
              <span className="text-slate-300">matchTier</span>: <span className="text-emerald-400">'Direct' | 'Review'</span>;
            </p>
            <p>{'}'}</p>
          </div>
        </motion.div>

        {/* Centerpiece: Interactive Design System Token Switcher & Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="rounded-2xl bg-[#111622]/95 border border-white/10 p-5 shadow-2xl backdrop-blur-xl relative overflow-hidden"
        >
          {/* Subtle gradient accent bar */}
          <div 
            className="absolute top-0 left-0 right-0 h-1 transition-colors duration-500"
            style={{ backgroundColor: current.accent }}
          />

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-violet-400">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white tracking-wide">Design System Playground</h4>
                <p className="text-[11px] text-slate-400">Interactive token state & component rhythm</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-lg border border-white/5">
              {(['violet', 'cyan', 'emerald'] as const).map((colorKey) => (
                <button
                  key={colorKey}
                  onClick={() => setActiveTheme(colorKey)}
                  className={`w-5 h-5 rounded-md transition-all ${
                    colorKey === 'violet' ? 'bg-violet-500' : colorKey === 'cyan' ? 'bg-cyan-500' : 'bg-emerald-500'
                  } ${activeTheme === colorKey ? 'ring-2 ring-white scale-110' : 'opacity-60 hover:opacity-100'}`}
                  aria-label={`Switch token to ${colorKey}`}
                />
              ))}
            </div>
          </div>

          {/* Interactive Simulated Product Card */}
          <div className="bg-[#0A0D14] rounded-xl p-4 border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-200 border border-white/10">
                  <Layers className="w-4 h-4 text-violet-400" />
                </div>
                <div>
                  <div className="text-xs font-medium text-white flex items-center gap-1.5">
                    <span>Merit Scholarship Engine</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="text-[11px] text-slate-400">Eligibility score computed</div>
                </div>
              </div>

              <span className={`text-[11px] font-mono font-medium px-2 py-0.5 rounded-full border ${current.badge} transition-colors duration-300`}>
                94% Match
              </span>
            </div>

            {/* Token Selector Row */}
            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-400 text-[11px]">Radius Token:</span>
              <div className="flex items-center gap-1">
                {[
                  { label: 'sm', radius: 'rounded-md' },
                  { label: 'lg', radius: 'rounded-xl' },
                  { label: 'full', radius: 'rounded-full' },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setActiveRadius(item.radius as any)}
                    className={`px-2 py-0.5 text-[10px] font-mono rounded border transition-colors ${
                      activeRadius === item.radius
                        ? 'border-violet-500 bg-violet-500/20 text-white'
                        : 'border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Dynamic Action Button */}
            <div className="pt-1">
              <button
                onClick={() => {
                  setButtonPressed(true);
                  setTimeout(() => setButtonPressed(false), 1200);
                }}
                className={`w-full py-2.5 px-4 text-xs font-semibold ${activeRadius} ${current.button} flex items-center justify-center gap-2 transition-all duration-200 transform active:scale-95 shadow-md`}
              >
                {buttonPressed ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    <span>State Transition Verified (24ms)</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-white/90" />
                    <span>Evaluate Criteria Pipeline</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-80" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Micro telemetry footer */}
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/5">
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span>Core Web Vitals: 99</span>
            </span>
            <span className="text-slate-500 font-mono">React 18 + Tailwind v3</span>
          </div>
        </motion.div>

        {/* Bottom Floating Stats Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-3 gap-2.5"
        >
          <div className="p-3 rounded-xl bg-[#111622]/80 border border-white/10 backdrop-blur-sm">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">INP Speed</div>
            <div className="text-sm font-bold text-white mt-0.5">&lt; 38ms</div>
            <div className="text-[10px] text-emerald-400 mt-0.5">Ultra responsive</div>
          </div>
          <div className="p-3 rounded-xl bg-[#111622]/80 border border-white/10 backdrop-blur-sm">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Search Time</div>
            <div className="text-sm font-bold text-violet-400 mt-0.5">~70% Cut</div>
            <div className="text-[10px] text-slate-400 mt-0.5">UniScholar impact</div>
          </div>
          <div className="p-3 rounded-xl bg-[#111622]/80 border border-white/10 backdrop-blur-sm">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Focus</div>
            <div className="text-sm font-bold text-cyan-400 mt-0.5">UI / UX</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Product Design</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
