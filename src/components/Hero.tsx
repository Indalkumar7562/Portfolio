import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  FileText, 
  Github, 
  Linkedin, 
  Mail, 
  Sparkles,
  Compass,
  MessageSquareCode,
  CheckCircle2
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Hero3D } from './Hero3D';

interface HeroProps {
  onOpenResume: () => void;
  onExploreWork: () => void;
  onContactMe: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onExploreWork, onContactMe }) => {
  return (
    <section id="top" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#080A12]">
      {/* 3D Space Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] bg-gradient-to-tr from-violet-600/15 via-indigo-600/10 to-cyan-500/10 blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Positioning, Headline, Bio, CTAs, Socials */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-emerald-300 tracking-wide">
                {PROFILE.availability.badge}
              </span>
              <span className="text-slate-600 font-mono text-xs">|</span>
              <span className="text-xs text-slate-300 font-normal">
                Targeting Demandbase UI &amp; Product Design
              </span>
            </motion.div>

            {/* Candidate Identity & Role */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-1.5"
            >
              <div className="text-xs sm:text-sm font-mono uppercase tracking-widest text-violet-400 font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-400" />
                <span>INDAL KUMAR</span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-300">
                Frontend Engineer | UI/UX Enthusiast | Product Developer
              </p>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]"
            >
              Designing Interfaces.{' '}
              <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
                Engineering Experiences.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl font-normal"
            >
              "I combine frontend engineering and product thinking to build intuitive, responsive, and scalable digital experiences."
            </motion.p>

            {/* Display Badges as requested: React.js, TypeScript, UI/UX Design, Product Engineering */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap gap-2 pt-1"
            >
              {['React.js', 'TypeScript', 'UI/UX Design', 'Product Engineering'].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-200 bg-[#101424] border border-white/10 px-3 py-1.5 rounded-full font-mono shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />
                  <span>{badge}</span>
                </span>
              ))}
            </motion.div>

            {/* Primary Action Buttons: Explore My Work, Download Resume, Contact Me */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <button
                onClick={onExploreWork}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Compass className="w-4 h-4 text-violet-200" />
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium text-xs sm:text-sm text-slate-200 bg-[#101424] hover:bg-[#161B2E] border border-white/10 hover:border-violet-500/40 shadow-sm transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-violet-400" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={onContactMe}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium text-xs sm:text-sm text-cyan-300 hover:text-white bg-cyan-950/30 hover:bg-cyan-900/40 border border-cyan-500/30 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <MessageSquareCode className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="pt-4 flex items-center gap-4 text-slate-400 text-xs border-t border-white/5"
            >
              <span className="font-mono text-slate-500">CONNECT:</span>
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors group"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4 group-hover:text-violet-400 transition-colors" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors group"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 group-hover:text-violet-400 transition-colors" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.social.email}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors group"
                aria-label="Email Indal Kumar"
              >
                <Mail className="w-4 h-4 group-hover:text-violet-400 transition-colors" />
                <span>Email</span>
              </a>
            </motion.div>

          </div>

          {/* Right Column: 3D Interactive WebGL Scene */}
          <div className="lg:col-span-6 flex justify-center">
            <Hero3D />
          </div>

        </div>
      </div>
    </section>
  );
};
