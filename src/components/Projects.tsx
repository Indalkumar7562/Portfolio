import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Github, 
  ExternalLink, 
  ChevronRight,
  TrendingUp,
  Workflow,
  Sparkles,
  Search,
  AlertCircle,
  Compass,
  ArrowRight
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/projects';
import { UniScholarPreview } from './UniScholarPreview';
import { SystemArchitecture } from './SystemArchitecture';
import { ProjectPreviewMockup } from './ProjectPreviewMockup';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const otherProjects = PROJECTS.filter((p) => !p.isPrimary);

  const scrollToArchitecture = () => {
    const el = document.getElementById('architecture');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* SECTION 1: PRIMARY PROJECT SHOWCASE */}
      <section id="projects" className="py-24 relative border-t border-white/5 bg-[#0A0D14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="max-w-3xl mb-16">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span>03 — FEATURED PRODUCT &amp; ENGINEERING</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
              Production web applications demonstrating full-stack engineering, user-centered interface design, and clean system architecture.
            </p>
          </div>

          {/* PRIMARY FEATURED PROJECT: UNISCHOLAR (Two-Column Layout) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-gradient-to-b from-[#111726] via-[#0E1322] to-[#0A0D15] border border-violet-500/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden"
          >
            {/* Ambient background glows */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-violet-600/15 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-0 left-10 w-[400px] h-[300px] bg-cyan-600/10 rounded-full blur-[130px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* LEFT SIDE: Large Application Preview with 4 Interactive Screens */}
              <div className="lg:col-span-6 space-y-3">
                <UniScholarPreview />
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
                  <span>Click tabs above to switch between views</span>
                  <span className="text-violet-400">Live Client Preview</span>
                </div>
              </div>

              {/* RIGHT SIDE: UniScholar Details, 4 Feature Cards, Tech & CTAs */}
              <div className="lg:col-span-6 space-y-6">
                
                {/* Header & Badges */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-violet-500/20 text-violet-300 border border-violet-500/40">
                      Primary Featured Project
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>~70% Search Time Reduction</span>
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight pt-1">
                    UniScholar
                  </h3>
                  <p className="text-base text-violet-300 font-medium">
                    AI-Powered Scholarship Discovery &amp; Eligibility Platform.
                  </p>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  "An AI-powered scholarship platform designed to simplify scholarship discovery, eligibility assessment, and recommendation workflows for students."
                </p>

                {/* 4 Feature Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  
                  {/* Feature 1: Eligibility Prediction */}
                  <div className="p-3.5 rounded-xl bg-[#141C2E] border border-white/5 hover:border-violet-500/30 transition-colors">
                    <div className="flex items-center gap-2 text-violet-300 font-semibold text-xs mb-1">
                      <Sparkles className="w-4 h-4 text-violet-400 shrink-0" />
                      <span>1. Eligibility Prediction</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      Algorithmic rule evaluation comparing student GPA, category, and domicile against eligibility bounds.
                    </p>
                  </div>

                  {/* Feature 2: Scholarship Discovery */}
                  <div className="p-3.5 rounded-xl bg-[#141C2E] border border-white/5 hover:border-cyan-500/30 transition-colors">
                    <div className="flex items-center gap-2 text-cyan-300 font-semibold text-xs mb-1">
                      <Search className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>2. Scholarship Discovery</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      Centralized searchable directory of verified government, private, and state institutional awards.
                    </p>
                  </div>

                  {/* Feature 3: Rejection Reason Analysis */}
                  <div className="p-3.5 rounded-xl bg-[#141C2E] border border-white/5 hover:border-amber-500/30 transition-colors">
                    <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs mb-1">
                      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>3. Rejection Reason Analysis</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      Transparent diagnostic breakdown explaining exact conditions that disqualified the applicant.
                    </p>
                  </div>

                  {/* Feature 4: Guided Recommendation Workflow */}
                  <div className="p-3.5 rounded-xl bg-[#141C2E] border border-white/5 hover:border-emerald-500/30 transition-colors">
                    <div className="flex items-center gap-2 text-emerald-300 font-semibold text-xs mb-1">
                      <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>4. Guided Recommendations</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      Progressive questionnaire directing students toward high-probability funding opportunities.
                    </p>
                  </div>

                </div>

                {/* Technology Badges */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-mono uppercase text-slate-400 font-semibold">
                    Technology Stack:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 text-slate-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://unischolar.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-600/30 transition-all transform hover:-translate-y-0.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>

                  <a
                    href="https://github.com/Indalkumar7562/UniScholar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-xs sm:text-sm text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Repository</span>
                  </a>

                  <button
                    onClick={scrollToArchitecture}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm text-violet-300 hover:text-white bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/40 shadow-sm transition-all"
                  >
                    <Workflow className="w-4 h-4 text-violet-400" />
                    <span>Explore Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Project-Reported Impact Indicator */}
                <div className="pt-2 border-t border-white/5 flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <span className="text-emerald-400 font-bold">★ Impact:</span>
                  <span>Approximately 70% reduction in manual scholarship search time.</span>
                </div>

              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 2 to 5: INTERACTIVE SYSTEM ARCHITECTURE ("Behind the Product") */}
      <SystemArchitecture />

      {/* SECTION 6: OTHER PROJECTS GRID */}
      <section className="py-24 relative border-t border-white/5 bg-[#090C14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold">
              06 — ADDITIONAL PLATFORMS &amp; SYSTEMS
            </span>
            <h3 className="text-3xl font-extrabold text-white tracking-tight mt-1">
              Other Selected Work
            </h3>
            <p className="mt-2 text-slate-400 text-sm sm:text-base">
              Full-stack operations portals, intelligent multi-agent workspaces, and responsive interface recreations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl bg-[#111726]/90 border border-white/10 overflow-hidden flex flex-col justify-between hover:border-violet-500/30 transition-all duration-300 shadow-subtle-card group"
              >
                <div>
                  {/* Visual Preview Header */}
                  <div 
                    className="p-3 bg-[#080B12] border-b border-white/5 cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                  >
                    <ProjectPreviewMockup project={project} />
                  </div>

                  {/* Project Body */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-1">
                      {project.badge && (
                        <span className="text-[10px] font-mono uppercase tracking-wider text-violet-400 font-semibold">
                          {project.badge}
                        </span>
                      )}
                      <h4 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-xs text-slate-400 font-medium">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-slate-300 border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/5 text-slate-500">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-6 pt-0 border-t border-white/5 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-3">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 font-medium transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>

                    {project.links.liveDemo && (
                      <a
                        href={project.links.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 font-medium transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 font-medium"
                  >
                    <span>Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Project Deep Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};
