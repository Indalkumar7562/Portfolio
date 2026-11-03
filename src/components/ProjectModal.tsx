import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Github, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles,
  TrendingUp,
  Code
} from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectPreviewMockup } from './ProjectPreviewMockup';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D111A] border border-white/15 p-6 sm:p-8 shadow-2xl z-10 space-y-6"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="space-y-2 pr-10">
            {project.badge && (
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-medium bg-violet-500/15 text-violet-300 border border-violet-500/30">
                {project.badge}
              </span>
            )}
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm text-slate-400 font-medium">
              {project.subtitle}
            </p>
          </div>

          {/* Large Project Preview */}
          <div className="pt-2">
            <ProjectPreviewMockup project={project} />
          </div>

          {/* Description */}
          <div className="p-4 rounded-2xl bg-[#111622] border border-white/5 space-y-2">
            <h4 className="text-xs font-mono text-violet-400 uppercase tracking-wider font-semibold">
              Project Overview
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed">
              {project.description}
            </p>
            {project.impact && (
              <div className="pt-2 flex items-center gap-2 text-xs text-emerald-400 font-medium">
                <TrendingUp className="w-4 h-4" />
                <span>Project Impact: {project.impact}</span>
              </div>
            )}
          </div>

          {/* Key Features & My Contribution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Key Features */}
            <div className="p-5 rounded-2xl bg-[#111622] border border-white/5 space-y-3">
              <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Key Features</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {project.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* My Contribution */}
            <div className="p-5 rounded-2xl bg-[#111622] border border-white/5 space-y-3">
              <h4 className="text-xs font-mono text-violet-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" />
                <span>My Contribution</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {project.myContribution.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Technologies Stack */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-white/5 text-slate-200 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View Repository</span>
              </a>

              {project.links.liveDemo && (
                <a
                  href={project.links.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-md transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live Demo</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="text-xs text-slate-400 hover:text-white px-3 py-2"
            >
              Close Window
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
