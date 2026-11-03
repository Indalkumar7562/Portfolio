import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layout, 
  Figma as FigmaIcon, 
  Server, 
  Database, 
  Wrench, 
  Sparkles,
  Network,
  CheckCircle2,
  Atom,
  FileCode2,
  Code2,
  Palette,
  Globe,
  Boxes,
  Zap,
  Terminal,
  Layers,
  Send,
  GitBranch,
  Monitor,
  Users,
  Grid,
  Smartphone
} from 'lucide-react';

interface TechItem {
  name: string;
  role: string;
  icon: any;
  highlight?: boolean;
}

interface TechCluster {
  id: string;
  name: string;
  shortLabel: string;
  accentColor: string;
  borderColor: string;
  glowColor: string;
  icon: any;
  description: string;
  interconnectsWith: string[];
  skills: TechItem[];
}

const ECOSYSTEM_CLUSTERS: TechCluster[] = [
  {
    id: 'frontend',
    name: 'Frontend Engineering',
    shortLabel: 'Frontend',
    accentColor: '#8B5CF6',
    borderColor: 'border-violet-500/40',
    glowColor: 'rgba(139, 92, 246, 0.3)',
    icon: Layout,
    description: 'Component-driven client architecture with strict type safety, responsive state management, and fluid 60fps micro-interactions.',
    interconnectsWith: ['UI/UX Design', 'Backend APIs', 'Engineering Tools'],
    skills: [
      { name: 'React.js', role: 'Component Lifecycles & Custom Hooks', icon: Atom, highlight: true },
      { name: 'TypeScript', role: 'Strict Typing & Generic Contracts', icon: FileCode2, highlight: true },
      { name: 'JavaScript (ES6+)', role: 'Async/Await, Closures, DOM APIs', icon: Code2, highlight: true },
      { name: 'Tailwind CSS', role: 'Utility-First Design Tokens', icon: Palette, highlight: true },
      { name: 'HTML5', role: 'Semantic Layouts & A11y Standards', icon: Globe },
      { name: 'CSS3', role: 'Flexbox, Grid & Micro-Animations', icon: Sparkles }
    ]
  },
  {
    id: 'uiux',
    name: 'UI / UX & Product Design',
    shortLabel: 'UI / UX',
    accentColor: '#06B6D4',
    borderColor: 'border-cyan-500/40',
    glowColor: 'rgba(6, 182, 212, 0.3)',
    icon: FigmaIcon,
    description: 'Translating user pain points into low-to-high fidelity wireframes, accessible color hierarchies, and consistent design systems.',
    interconnectsWith: ['Frontend Engineering', 'User Research'],
    skills: [
      { name: 'Figma', role: 'Layouts, Tokens & Component Variants', icon: FigmaIcon, highlight: true },
      { name: 'Wireframing', role: 'Information Architecture & Blueprints', icon: Grid, highlight: true },
      { name: 'Prototyping', role: 'Interactive User Flow Validation', icon: Sparkles },
      { name: 'Responsive Design', role: 'Multi-Breakpoint Spatial Systems', icon: Smartphone },
      { name: 'User-Centered Design', role: 'Empathy Mapping & Usability Audits', icon: Users, highlight: true }
    ]
  },
  {
    id: 'backend',
    name: 'Backend & API Architecture',
    shortLabel: 'Backend',
    accentColor: '#A78BFA',
    borderColor: 'border-purple-500/40',
    glowColor: 'rgba(167, 139, 250, 0.3)',
    icon: Server,
    description: 'Modular routing, token-based authentication, request validation, and clean RESTful endpoint conventions.',
    interconnectsWith: ['Frontend Engineering', 'Databases'],
    skills: [
      { name: 'Node.js', role: 'Event-Driven Runtime & Microservices', icon: Terminal, highlight: true },
      { name: 'Express.js', role: 'REST Routing & Auth Middleware', icon: Layers, highlight: true },
      { name: 'REST APIs', role: 'Contract Design & JSON Serialization', icon: Network, highlight: true }
    ]
  },
  {
    id: 'database',
    name: 'Databases & Data Modeling',
    shortLabel: 'Databases',
    accentColor: '#10B981',
    borderColor: 'border-emerald-500/40',
    glowColor: 'rgba(16, 185, 129, 0.3)',
    icon: Database,
    description: 'Structured schema modeling, relational integrity, and indexed document collections.',
    interconnectsWith: ['Backend Services'],
    skills: [
      { name: 'MongoDB', role: 'Document Collections & Mongoose Schemas', icon: Boxes, highlight: true },
      { name: 'PostgreSQL', role: 'Relational Entities & ACID Constraints', icon: Database, highlight: true },
      { name: 'MySQL', role: 'Tabular Schemas & Relational Queries', icon: Zap }
    ]
  },
  {
    id: 'tools',
    name: 'Engineering Tools & Workflows',
    shortLabel: 'Tools',
    accentColor: '#F59E0B',
    borderColor: 'border-amber-500/40',
    glowColor: 'rgba(245, 158, 11, 0.3)',
    icon: Wrench,
    description: 'Modern developer ergonomics, version control collaboration, automated testing, and bundling pipelines.',
    interconnectsWith: ['Frontend & Backend Workflows'],
    skills: [
      { name: 'Git & GitHub', role: 'Version Control, Branching & PRs', icon: GitBranch, highlight: true },
      { name: 'VS Code', role: 'Configured TypeScript Environment', icon: Monitor },
      { name: 'Postman', role: 'API Contract & Payload Validation', icon: Send }
    ]
  }
];

export const Skills: React.FC = () => {
  const [selectedClusterId, setSelectedClusterId] = useState<string>('frontend');

  const activeCluster = ECOSYSTEM_CLUSTERS.find((c) => c.id === selectedClusterId) || ECOSYSTEM_CLUSTERS[0];

  return (
    <section id="skills" className="py-24 relative border-t border-white/5 bg-[#080A12] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[400px] bg-violet-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold mb-2 flex items-center gap-2">
            <Network className="w-4 h-4 text-violet-400" />
            <span>02 — INTERCONNECTED TECHNOLOGY ECOSYSTEM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Technical Ecosystem
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            Explore the interconnected tools, frameworks, and design systems I use to build scalable products. No arbitrary percentages — focused strictly on production capability.
          </p>
        </div>

        {/* Ecosystem Hub Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-2 rounded-2xl bg-[#101321] border border-white/10 mb-8 overflow-x-auto">
          {ECOSYSTEM_CLUSTERS.map((cluster) => {
            const Icon = cluster.icon;
            const isSelected = selectedClusterId === cluster.id;
            return (
              <button
                key={cluster.id}
                onClick={() => setSelectedClusterId(cluster.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                <span>{cluster.name}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-500'
                }`}>
                  {cluster.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Cluster Spotlight & Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCluster.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl bg-gradient-to-b from-[#101321] to-[#0A0D15] border border-white/10 p-6 sm:p-10 shadow-2xl space-y-8"
          >
            {/* Cluster Header & Relationship Mapping */}
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-white/5 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="p-2.5 rounded-xl bg-violet-600/20 text-violet-400 border border-violet-500/30">
                    {React.createElement(activeCluster.icon, { className: 'w-5 h-5' })}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {activeCluster.name}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {activeCluster.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Interconnect Pill */}
              <div className="p-3 rounded-xl bg-[#080A12] border border-white/5 text-xs font-mono space-y-1">
                <div className="text-[10px] text-slate-500 uppercase">Ecosystem Interconnections:</div>
                <div className="flex flex-wrap gap-1.5 text-violet-300">
                  {activeCluster.interconnectsWith.map((conn) => (
                    <span key={conn} className="px-2 py-0.5 rounded bg-violet-500/10 border border-violet-500/20 text-[10px]">
                      ↔ {conn}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Floating Technology Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeCluster.skills.map((skill, index) => {
                const SkillIcon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className={`p-4 rounded-2xl border transition-all duration-200 cursor-default shadow-subtle-card ${
                      skill.highlight
                        ? 'bg-[#141A2D]/90 border-violet-500/30 shadow-violet-500/10'
                        : 'bg-[#101321]/70 border-white/5 hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl border ${
                          skill.highlight
                            ? 'bg-violet-600/20 text-violet-300 border-violet-500/40'
                            : 'bg-white/5 text-slate-300 border-white/10'
                        }`}>
                          <SkillIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white flex items-center gap-1.5">
                            <span>{skill.name}</span>
                            {skill.highlight && (
                              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                            )}
                          </div>
                          <span className="text-[11px] text-slate-400 font-mono block mt-0.5">
                            {skill.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Footnote */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Production Experience Verified</span>
              </span>
              <span className="text-slate-500">Configured in src/data/skills.ts</span>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
