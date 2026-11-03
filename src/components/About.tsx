import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Code, 
  HeartHandshake, 
  Target, 
  Compass,
  Sparkles
} from 'lucide-react';
import { About3DVisual } from './About3DVisual';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative border-t border-white/5 bg-[#080A12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span>01 — PHILOSOPHY &amp; BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Engineering with a Product Mindset
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            Where frontend architecture, responsive systems, and human-centered ergonomics meet.
          </p>
        </div>

        {/* Split Screen Layout: Left 3D Abstract Visual, Right Narrative & Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: 3D Abstract Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-[#101321] to-[#0A0D15] border border-white/10 p-4 shadow-2xl relative overflow-hidden"
          >
            <About3DVisual />
          </motion.div>

          {/* Right Column: Introduction & Core Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Core Candidate Bio */}
            <div className="rounded-3xl bg-[#101321]/90 border border-white/10 p-6 sm:p-8 shadow-xl space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Indal Kumar</h3>
                  <p className="text-xs text-slate-400">Final-Year CSE Student • Parul University, Vadodara, Gujarat</p>
                </div>
              </div>

              {/* Exact user-provided narrative */}
              <div className="space-y-3 text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
                <p>
                  "I'm a final-year Computer Science Engineering student at Parul University, passionate about frontend development, product engineering, and user-centered design."
                </p>
                <p className="text-slate-300 text-sm">
                  "I enjoy building scalable web applications and transforming complex requirements into simple, intuitive user experiences."
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
                  Target: Demandbase UI &amp; Product Team
                </span>
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  Design Tokens &amp; Ergonomics
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                  Full-Stack Architecture (MERN)
                </span>
              </div>
            </div>

            {/* 4 Pillars Grid: Education, Development Interests, Product Mindset, Technical Interests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Pillar 1: Education */}
              <div className="p-4 rounded-2xl bg-[#101321]/80 border border-white/10 hover:border-violet-500/30 transition-all shadow-subtle-card">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20 flex items-center justify-center mb-2.5">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white tracking-wide">1. Education</h4>
                <p className="text-[11px] text-violet-300 font-medium mt-0.5">Parul University, Vadodara</p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  B.Tech in Computer Science &amp; Engineering (Final Year). Solid algorithmic grounding in DSA, DBMS, and Software Design.
                </p>
              </div>

              {/* Pillar 2: Development Interests */}
              <div className="p-4 rounded-2xl bg-[#101321]/80 border border-white/10 hover:border-cyan-500/30 transition-all shadow-subtle-card">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center mb-2.5">
                  <Code className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white tracking-wide">2. Development Interests</h4>
                <p className="text-[11px] text-cyan-300 font-medium mt-0.5">Component Architectures</p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Type-safe React client systems, performant DOM lifecycles, custom hooks, and scalable state synchronization.
                </p>
              </div>

              {/* Pillar 3: Product Mindset */}
              <div className="p-4 rounded-2xl bg-[#101321]/80 border border-white/10 hover:border-emerald-500/30 transition-all shadow-subtle-card">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-2.5">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white tracking-wide">3. Product Mindset</h4>
                <p className="text-[11px] text-emerald-300 font-medium mt-0.5">User-Centered Simplicity</p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Focusing on user workflows first. Eliminating cognitive friction in data-dense SaaS interfaces before adding decorative polish.
                </p>
              </div>

              {/* Pillar 4: Technical Interests */}
              <div className="p-4 rounded-2xl bg-[#101321]/80 border border-white/10 hover:border-violet-500/30 transition-all shadow-subtle-card">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20 flex items-center justify-center mb-2.5">
                  <Target className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white tracking-wide">4. Technical Interests</h4>
                <p className="text-[11px] text-violet-300 font-medium mt-0.5">Demandbase Engineering</p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Design systems tokens, micro-interactions (sub-50ms INP), WebGL data visualizations, and robust REST APIs.
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
