import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lightbulb, 
  Users, 
  Grid, 
  Palette, 
  Code2, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Info,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { UNISCHOLAR_CASE_STUDY } from '../data/caseStudies';
import { WireframeMockup } from './WireframeMockup';

export const CaseStudies: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const caseStudy = UNISCHOLAR_CASE_STUDY;
  const currentStage = caseStudy.stages[activeStageIndex];

  const stageIcons = [
    <Lightbulb className="w-4 h-4 text-amber-400" />,
    <Users className="w-4 h-4 text-cyan-400" />,
    <Grid className="w-4 h-4 text-violet-400" />,
    <Palette className="w-4 h-4 text-pink-400" />,
    <Code2 className="w-4 h-4 text-emerald-400" />,
    <CheckCircle2 className="w-4 h-4 text-violet-400" />
  ];

  return (
    <section id="case-studies" className="py-24 relative border-t border-white/5 bg-[#0C1019]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Eyebrow & Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span>04 — PRODUCT DESIGN &amp; UX CASE STUDY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            From Problem to Product
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            A comprehensive design journey detailing how student scholarship discovery friction was identified, wireframed, designed, and engineered in UniScholar.
          </p>
        </div>

        {/* Horizontal Process Stepper / Timeline */}
        <div className="mb-10 overflow-x-auto pb-3">
          <div className="flex items-center gap-2 min-w-max p-1.5 rounded-2xl bg-[#111622] border border-white/10">
            {caseStudy.stages.map((stage, idx) => {
              const isSelected = activeStageIndex === idx;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStageIndex(idx)}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-md flex items-center justify-center font-mono text-[10px] ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-400'
                  }`}>
                    {stage.stepNumber}
                  </span>
                  <span>{stage.title}</span>
                  {idx < caseStudy.stages.length - 1 && (
                    <ChevronRight className={`w-3.5 h-3.5 ml-1 ${isSelected ? 'text-violet-200' : 'text-slate-600'}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Deep-Dive Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStage.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="rounded-3xl bg-[#111622]/90 border border-white/10 p-6 sm:p-10 shadow-2xl space-y-8"
          >
            {/* Stage Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-white/5 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                    {stageIcons[activeStageIndex]}
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-violet-400 font-semibold">
                    Stage {currentStage.stepNumber} of 06
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight pt-1">
                  {currentStage.title}
                </h3>
                <p className="text-sm text-violet-300 font-medium">
                  {currentStage.subtitle}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#0A0D14] border border-white/5 text-xs text-slate-400 font-mono">
                {currentStage.roleAndTools}
              </div>
            </div>

            {/* Stage Description & Insights Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Narrative & Key Insights */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold mb-2">
                    Phase Breakdown &amp; Context
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {currentStage.description}
                  </p>
                </div>

                {/* Key Insights List */}
                <div className="p-5 rounded-2xl bg-[#0A0D14]/80 border border-white/5 space-y-3">
                  <h5 className="text-xs font-semibold text-white tracking-wide flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                    <span>Key Discoveries &amp; Decisions</span>
                  </h5>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {currentStage.keyInsights.map((insight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverables */}
                <div className="space-y-2">
                  <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    Core Deliverables
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {currentStage.deliverables.map((del, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 text-slate-300 border border-white/10"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Next Stage Navigation */}
                <div className="pt-2">
                  {activeStageIndex < caseStudy.stages.length - 1 ? (
                    <button
                      onClick={() => setActiveStageIndex(activeStageIndex + 1)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors"
                    >
                      <span>Proceed to {caseStudy.stages[activeStageIndex + 1].shortLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <a
                      href="https://unischolar.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <span>Test Live UniScholar Platform</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right Side: Interactive Wireframe Mockup Canvas */}
              <div className="lg:col-span-7">
                <WireframeMockup initialView={currentStage.wireframeView || 'dashboard'} />
              </div>

            </div>

          </motion.div>
        </AnimatePresence>

        {/* Case Study Outcome Summary Banner */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-violet-950/40 via-[#111622] to-indigo-950/40 border border-violet-500/20 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Quantified Outcome
              </span>
              <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {caseStudy.outcomeSummary.highlight}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                By grounding the frontend in empathetic user research and structured design tokens, UniScholar reduced manual scholarship hunting from a multi-day ordeal to a 3-step predictive match.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-center">
              {caseStudy.outcomeSummary.metrics.slice(0, 4).map((metric, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#0A0D14]/80 border border-white/5">
                  <div className="text-lg font-extrabold text-violet-400 font-mono">
                    {metric.value}
                  </div>
                  <div className="text-[11px] font-semibold text-white mt-0.5">
                    {metric.label}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                    {metric.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Figma Design Placeholder Disclaimer */}
        <div className="mt-6 p-4 rounded-xl bg-[#111622]/40 border border-white/5 flex items-start gap-3 max-w-3xl text-xs text-slate-400">
          <Info className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-slate-300">Design Artifact Transparency:</strong> Wireframe and UI mockups presented above represent the architectural design journey and component prototypes. Direct Figma community links can be embedded upon completion of ongoing design system iterations.
          </p>
        </div>

      </div>
    </section>
  );
};
