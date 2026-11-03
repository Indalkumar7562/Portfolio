import React from 'react';
import { 
  Globe, 
  Search, 
  Sparkles, 
  Database, 
  ShieldCheck, 
  Bot, 
  Terminal, 
  Tv, 
  ExternalLink,
  ChevronRight,
  Award
} from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectPreviewMockupProps {
  project: ProjectItem;
}

export const ProjectPreviewMockup: React.FC<ProjectPreviewMockupProps> = ({ project }) => {
  return (
    <div className="relative w-full rounded-2xl bg-[#080B11] border border-white/10 overflow-hidden shadow-2xl flex flex-col">
      {/* Mock Browser Header / Chrome */}
      <div className="bg-[#111622] px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          <div className="hidden sm:flex items-center gap-1.5 ml-3 px-3 py-1 rounded-md bg-[#0A0D14] border border-white/5 text-[11px] font-mono text-slate-400">
            <Globe className="w-3 h-3 text-slate-500" />
            <span>
              {project.id === 'unischolar' 
                ? 'https://unischolar.vercel.app' 
                : `https://${project.id}.indal.dev`}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider bg-white/5 px-2 py-0.5 rounded border border-white/5">
            UI / UX Preview
          </span>
          {project.links.liveDemo && (
            <a
              href={project.links.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] text-violet-400 hover:text-violet-300 font-medium flex items-center gap-0.5 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20"
            >
              <span>Live Site</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          )}
        </div>
      </div>

      {/* Mock Interface Content based on Project */}
      <div className="p-4 sm:p-5 bg-gradient-to-b from-[#0A0D14] to-[#0E131F] min-h-[260px] sm:min-h-[300px] flex flex-col justify-between">
        {project.id === 'unischolar' && (
          <div className="space-y-4">
            {/* Top Bar with Search & Filter */}
            <div className="flex items-center justify-between gap-3 bg-[#111622] p-2 rounded-xl border border-white/5">
              <div className="flex items-center gap-2 text-xs text-slate-400 px-2 flex-1">
                <Search className="w-3.5 h-3.5 text-violet-400" />
                <span className="text-slate-300 truncate">Search scholarships by degree, GPA, or category...</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-violet-300 bg-violet-500/20 border border-violet-500/30 px-2.5 py-1 rounded-lg shrink-0">
                <Sparkles className="w-3 h-3 text-violet-400" />
                <span>AI Eligibility: Active</span>
              </div>
            </div>

            {/* Simulated Scholarship Card */}
            <div className="p-3.5 rounded-xl bg-[#141A29] border border-white/10 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-white">National Merit STEM Fellowship</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded font-mono">
                      94% Match
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Ministry of Education &amp; Tech Innovation • ₹50,000 / Year
                  </p>
                </div>
                <span className="text-[10px] text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded shrink-0">
                  12 Days Left
                </span>
              </div>

              {/* Criteria Progress */}
              <div className="space-y-1.5 pt-1 border-t border-white/5 text-[11px]">
                <div className="flex justify-between text-slate-400 text-[10px]">
                  <span>Criteria Validation: 4 of 4 Met</span>
                  <span className="text-emerald-400 font-mono">Eligible</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-black/40 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-500 to-emerald-400 w-[94%]" />
                </div>
              </div>

              {/* Action */}
              <div className="flex items-center justify-between pt-1 text-[11px]">
                <span className="text-[10px] text-slate-400">Rejection Risk: Minimal (High Profile Alignment)</span>
                <span className="text-violet-400 font-semibold flex items-center gap-0.5">
                  Apply Now <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Metrics Footer */}
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2 rounded-lg bg-[#111622]/80 border border-white/5 flex items-center justify-between">
                <span className="text-slate-400">Search Time Saved:</span>
                <span className="text-emerald-400 font-semibold">~70%</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111622]/80 border border-white/5 flex items-center justify-between">
                <span className="text-slate-400">Matching Mode:</span>
                <span className="text-violet-400 font-mono">Predictive AI</span>
              </div>
            </div>
          </div>
        )}

        {project.id === 'mini-erp-crm' && (
          <div className="space-y-4">
            {/* Header with RBAC indicator */}
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-semibold text-white">Operations &amp; CRM Console</span>
              </div>
              <span className="text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/25 px-2 py-0.5 rounded-full flex items-center gap-1 font-mono">
                <ShieldCheck className="w-3 h-3 text-cyan-400" />
                RBAC: Admin Role
              </span>
            </div>

            {/* Data Table Preview */}
            <div className="rounded-xl border border-white/5 overflow-hidden text-[11px]">
              <div className="grid grid-cols-4 bg-[#111622] p-2 text-slate-400 font-mono text-[10px]">
                <span>Customer</span>
                <span>Challan ID</span>
                <span>Stock / Status</span>
                <span className="text-right">Action</span>
              </div>
              <div className="divide-y divide-white/5 bg-[#0D121D]">
                <div className="grid grid-cols-4 p-2.5 items-center text-slate-300">
                  <span className="font-medium text-white">Apex Logistics</span>
                  <span className="font-mono text-slate-400">#CH-9821</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Dispatched
                  </span>
                  <span className="text-right text-violet-400 font-mono text-[10px]">View Detail</span>
                </div>
                <div className="grid grid-cols-4 p-2.5 items-center text-slate-300">
                  <span className="font-medium text-white">Nexus Retail Corp</span>
                  <span className="font-mono text-slate-400">#CH-9822</span>
                  <span className="text-amber-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> In Inventory
                  </span>
                  <span className="text-right text-violet-400 font-mono text-[10px]">Process</span>
                </div>
              </div>
            </div>

            {/* Quick KPI Row */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
              <div className="p-2 rounded-lg bg-[#111622] border border-white/5">
                <div className="text-slate-400">PostgreSQL Schema</div>
                <div className="text-white font-semibold mt-0.5">Prisma ORM</div>
              </div>
              <div className="p-2 rounded-lg bg-[#111622] border border-white/5">
                <div className="text-slate-400">Type Safety</div>
                <div className="text-cyan-400 font-semibold mt-0.5">TypeScript 100%</div>
              </div>
              <div className="p-2 rounded-lg bg-[#111622] border border-white/5">
                <div className="text-slate-400">Inventory Sync</div>
                <div className="text-emerald-400 font-semibold mt-0.5">Live Updates</div>
              </div>
            </div>
          </div>
        )}

        {project.id === 'multi-agent-ai' && (
          <div className="space-y-3.5">
            {/* Multi-Agent Orchestrator Header */}
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-violet-400" />
                <span className="text-xs font-semibold text-white">Multi-Agent Workflow Mesh</span>
              </div>
              <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">
                ● 3 Agents Connected
              </span>
            </div>

            {/* Interconnected Visual Agent Graph */}
            <div className="relative p-3 rounded-xl bg-[#090C16] border border-white/5">
              <div className="flex items-center justify-between gap-2 text-center text-[10px] font-mono">
                {/* Node 1: Master Orchestrator */}
                <div className="p-2 rounded-lg bg-violet-600/30 border border-violet-500/40 text-white flex-1">
                  <div className="font-bold text-violet-300">Orchestrator</div>
                  <div className="text-[9px] text-slate-400">Task Router</div>
                </div>

                <span className="text-violet-400 font-bold">&rarr;</span>

                {/* Node 2: Chat Agent */}
                <div className="p-2 rounded-lg bg-[#141C2E] border border-white/10 text-slate-200 flex-1">
                  <div className="font-bold text-cyan-300">Chat Agent</div>
                  <div className="text-[9px] text-slate-400">Context Memory</div>
                </div>

                <span className="text-cyan-400 font-bold">&rarr;</span>

                {/* Node 3: Code Agent */}
                <div className="p-2 rounded-lg bg-[#141C2E] border border-white/10 text-slate-200 flex-1">
                  <div className="font-bold text-emerald-300">Code Agent</div>
                  <div className="text-[9px] text-slate-400">Syntax Generation</div>
                </div>
              </div>
            </div>

            {/* Simulated Streaming Execution */}
            <div className="p-2.5 rounded-xl bg-[#141A29] border border-white/5 space-y-1.5 font-mono text-[10px]">
              <div className="flex items-center justify-between text-violet-300">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-violet-400" />
                  <span>Agent Stream Telemetry</span>
                </span>
                <span className="text-emerald-400">180ms Latency</span>
              </div>
              <p className="text-slate-300 bg-[#080A12] p-2 rounded border border-white/5 leading-relaxed">
                &gt; Orchestrator routed query to Code Agent.<br />
                &gt; AST validation passed. Output dispatched.
              </p>
            </div>
          </div>
        )}

        {project.id === 'netflix-clone' && (
          <div className="space-y-4">
            {/* Netflix Interface Header */}
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Tv className="w-4 h-4 text-red-500" />
                <span className="text-xs font-bold text-red-500 tracking-wider font-mono">NETFLIX</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">Vanilla HTML5 / CSS3 / ES6+</span>
            </div>

            {/* Simulated Hero Billboard */}
            <div className="relative rounded-xl bg-gradient-to-r from-red-950/40 via-black to-slate-900 p-4 border border-red-500/20 space-y-2">
              <div className="text-[10px] font-mono text-red-400 tracking-widest uppercase">Responsive Recreation</div>
              <h4 className="text-xs sm:text-sm font-bold text-white">Unlimited movies, TV shows, and more</h4>
              <p className="text-[11px] text-slate-400">Watch anywhere. Cancel anytime.</p>
              
              <div className="pt-2 flex items-center gap-2">
                <div className="px-3 py-1 bg-red-600 rounded text-[11px] font-semibold text-white">
                  Get Started &gt;
                </div>
                <span className="text-[10px] text-slate-400 font-mono">Pixel-accurate Breakpoints</span>
              </div>
            </div>

            {/* Feature Accordion State Preview */}
            <div className="p-2.5 rounded-lg bg-[#111622] border border-white/5 flex items-center justify-between text-[11px] text-slate-300">
              <span>FAQ Accordion Module (Zero External JS Libraries)</span>
              <span className="text-red-400 font-mono text-[10px]">+ Expand</span>
            </div>
          </div>
        )}

        {/* Clear Placeholder / Preview Identifier Notice */}
        <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400">
          <span className="flex items-center gap-1 font-mono">
            <Award className="w-3 h-3 text-violet-400" />
            <span>Interactive Architectural Preview</span>
          </span>
          <span className="text-slate-400 font-mono">
            {project.technologies.slice(0, 3).join(' • ')}
          </span>
        </div>
      </div>
    </div>
  );
};
