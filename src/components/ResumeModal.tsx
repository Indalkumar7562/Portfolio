import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Printer, 
  MapPin
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#0F1422] border border-white/15 p-6 sm:p-10 shadow-2xl z-10 space-y-8"
        >
          {/* Top Bar with Actions */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
                Curriculum Vitae Preview • Indal Kumar
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white"
                aria-label="Close resume preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Sheet */}
          <div className="bg-[#0A0D14] text-slate-200 rounded-2xl p-6 sm:p-10 border border-white/10 space-y-8 font-sans">
            
            {/* Resume Header */}
            <div className="border-b border-white/10 pb-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h1 className="text-3xl font-extrabold text-white tracking-tight">
                  {PROFILE.name}
                </h1>
                <span className="text-xs font-mono text-violet-400 font-medium">
                  Demandbase Candidate Profile
                </span>
              </div>

              <p className="text-sm font-medium text-slate-300">
                {PROFILE.role}
              </p>

              {/* Contact line */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-500" />
                  <span>Vadodara, Gujarat, India</span>
                </span>
                <span>•</span>
                <a href={`mailto:${PROFILE.social.email}`} className="text-violet-300 hover:underline">
                  {PROFILE.social.email}
                </a>
                <span>•</span>
                <a href={PROFILE.social.github} target="_blank" rel="noopener noreferrer" className="text-violet-300 hover:underline">
                  github.com/Indalkumar7562
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-wider text-violet-400 font-bold">
                Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {PROFILE.bioIntro}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-violet-400 font-bold">
                Education
              </h2>
              <div className="text-xs sm:text-sm space-y-1">
                <div className="flex justify-between font-semibold text-white">
                  <span>{PROFILE.education.institution}, Vadodara, Gujarat</span>
                  <span className="font-mono text-xs text-slate-400">2021 – 2025</span>
                </div>
                <div className="text-violet-300">
                  {PROFILE.education.degree} in {PROFILE.education.field} (Final-Year Student)
                </div>
                <p className="text-xs text-slate-400 pt-1">
                  Relevant Coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, Database Systems, Web Technologies.
                </p>
              </div>
            </div>

            {/* Featured Projects */}
            <div className="space-y-4">
              <h2 className="text-xs font-mono uppercase tracking-wider text-violet-400 font-bold">
                Key Technical Projects
              </h2>

              <div className="space-y-4">
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className="space-y-1.5 text-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <span className="font-bold text-white text-sm">
                        {proj.title}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {proj.technologies.slice(0, 4).join(', ')}
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      {proj.description}
                    </p>
                    {proj.impact && (
                      <p className="text-emerald-400 font-mono text-[11px]">
                        ★ {proj.impact}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Core Competencies */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-violet-400 font-bold">
                Technical Toolkit &amp; Proficiencies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                    <div className="font-semibold text-white mb-1">{cat.name}</div>
                    <div className="text-slate-400 font-mono text-[11px]">
                      {cat.skills.map((s) => s.name).join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
