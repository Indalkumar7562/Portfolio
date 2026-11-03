import React, { useState } from 'react';
import { 
  Grid, 
  LayoutDashboard, 
  ListFilter, 
  CheckSquare, 
  Filter
} from 'lucide-react';

interface WireframeMockupProps {
  initialView?: 'dashboard' | 'listing' | 'assessment';
}

export const WireframeMockup: React.FC<WireframeMockupProps> = ({ initialView = 'dashboard' }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'listing' | 'assessment'>(initialView);
  const [mode, setMode] = useState<'wireframe' | 'highfi'>('wireframe');

  return (
    <div className="rounded-2xl bg-[#080B11] border border-white/10 p-5 sm:p-6 space-y-5 shadow-2xl">
      {/* Top Controller Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-violet-400">
            <Grid className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white tracking-wide">
              {mode === 'wireframe' ? 'Low-Fidelity Wireframe Blueprint' : 'High-Fidelity Interface Mockup'}
            </h4>
            <p className="text-[11px] text-slate-400">
              Interactive Design Concept Placeholder (Configurable for Figma Embeds)
            </p>
          </div>
        </div>

        {/* Mode Toggle & View Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Wireframe vs Hi-Fi Toggle */}
          <div className="flex items-center p-1 rounded-lg bg-[#111622] border border-white/10 text-[11px] font-mono">
            <button
              onClick={() => setMode('wireframe')}
              className={`px-2.5 py-1 rounded transition-colors ${
                mode === 'wireframe'
                  ? 'bg-slate-700 text-white font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Lo-Fi Wireframe
            </button>
            <button
              onClick={() => setMode('highfi')}
              className={`px-2.5 py-1 rounded transition-colors ${
                mode === 'highfi'
                  ? 'bg-violet-600 text-white font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Hi-Fi System
            </button>
          </div>

          {/* Interface Screen Switcher */}
          <div className="flex items-center gap-1 bg-[#111622] p-1 rounded-lg border border-white/10 text-[11px]">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-2.5 py-1 rounded flex items-center gap-1 transition-colors ${
                activeTab === 'dashboard'
                  ? 'bg-white/10 text-white font-medium'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3 h-3" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab('listing')}
              className={`px-2.5 py-1 rounded flex items-center gap-1 transition-colors ${
                activeTab === 'listing'
                  ? 'bg-white/10 text-white font-medium'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ListFilter className="w-3 h-3" />
              <span>Listing</span>
            </button>
            <button
              onClick={() => setActiveTab('assessment')}
              className={`px-2.5 py-1 rounded flex items-center gap-1 transition-colors ${
                activeTab === 'assessment'
                  ? 'bg-white/10 text-white font-medium'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <CheckSquare className="w-3 h-3" />
              <span>Assessment</span>
            </button>
          </div>
        </div>
      </div>

      {/* Wireframe Canvas Window */}
      <div
        className={`rounded-xl p-5 min-h-[320px] transition-all border ${
          mode === 'wireframe'
            ? 'bg-[#0E121A] border-dashed border-slate-700 font-mono text-slate-400'
            : 'bg-gradient-to-b from-[#0F1422] to-[#0A0D14] border-white/10 text-slate-200'
        }`}
      >
        {/* VIEW 1: STUDENT DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <span className={mode === 'wireframe' ? 'text-slate-400' : 'text-violet-400'}>
                  [WIRE-01]
                </span>
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Student Portal Dashboard Blueprint
                </span>
              </div>
              <span className="text-[10px] text-slate-500">Grid: 12-col spatial scale</span>
            </div>

            {/* Metric Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className={`p-3 rounded-lg border ${mode === 'wireframe' ? 'border-dashed border-slate-600 bg-slate-800/40' : 'bg-[#141A29] border-violet-500/20'}`}>
                <div className="text-[10px] uppercase text-slate-400">Total Matched Grants</div>
                <div className="text-lg font-bold text-white mt-1">14 Available</div>
                <div className="text-[10px] text-emerald-400 mt-0.5">3 High Probability</div>
              </div>
              <div className={`p-3 rounded-lg border ${mode === 'wireframe' ? 'border-dashed border-slate-600 bg-slate-800/40' : 'bg-[#141A29] border-violet-500/20'}`}>
                <div className="text-[10px] uppercase text-slate-400">Saved Applications</div>
                <div className="text-lg font-bold text-white mt-1">4 In Progress</div>
                <div className="text-[10px] text-amber-400 mt-0.5">Next deadline in 5d</div>
              </div>
              <div className={`p-3 rounded-lg border ${mode === 'wireframe' ? 'border-dashed border-slate-600 bg-slate-800/40' : 'bg-[#141A29] border-violet-500/20'}`}>
                <div className="text-[10px] uppercase text-slate-400">Profile Completeness</div>
                <div className="text-lg font-bold text-white mt-1">92%</div>
                <div className="text-[10px] text-violet-400 mt-0.5">Academic records verified</div>
              </div>
            </div>

            {/* Task Flow Card */}
            <div className={`p-4 rounded-xl border ${mode === 'wireframe' ? 'border-dashed border-slate-600 bg-slate-800/20' : 'bg-[#141A29] border-white/5'}`}>
              <div className="text-xs font-semibold text-white mb-2 flex items-center justify-between">
                <span>Active Recommendation Feed</span>
                <span className="text-[10px] font-mono text-slate-400">Sort: Highest Match Score</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded bg-black/40 border border-white/5 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">Merit Scholarship in Engineering (PU-2025)</div>
                    <div className="text-[11px] text-slate-400">Criteria: Min CGPA &gt;= 8.0 • Parul University Verified</div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${mode === 'wireframe' ? 'bg-slate-700 text-slate-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                    96% Eligible
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: SCHOLARSHIP LISTING */}
        {activeTab === 'listing' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <span className={mode === 'wireframe' ? 'text-slate-400' : 'text-violet-400'}>
                  [WIRE-02]
                </span>
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Scholarship Discovery &amp; Filter Architecture
                </span>
              </div>
              <span className="text-[10px] text-slate-500">Faceted Filter Pattern</span>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center gap-2 p-2 rounded-lg bg-black/30 border border-white/5 text-[11px]">
              <span className="text-slate-400 flex items-center gap-1">
                <Filter className="w-3 h-3 text-violet-400" /> Filters:
              </span>
              <span className="px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">B.Tech CSE</span>
              <span className="px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">National &amp; State</span>
              <span className="px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">Annual Amount &gt; ₹30k</span>
              <span className="text-violet-400 text-[10px] ml-auto">+ Add Filter Criteria</span>
            </div>

            {/* Scannable Card */}
            <div className={`p-4 rounded-xl border ${mode === 'wireframe' ? 'border-dashed border-slate-600 bg-slate-800/30' : 'bg-[#141A29] border-white/10'}`}>
              <div className="flex items-start justify-between">
                <div>
                  <h5 className="text-xs font-semibold text-white">Pragati Scholarship Scheme for Technical Education</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">Government of India • ₹50,000 per annum</p>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Instant Assessment Ready
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-black/40 text-slate-300 border border-white/5">Degree: B.Tech</span>
                <span className="px-2 py-0.5 rounded bg-black/40 text-slate-300 border border-white/5">Semester: Final Year</span>
                <span className="px-2 py-0.5 rounded bg-black/40 text-slate-300 border border-white/5">State: Gujarat</span>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: ELIGIBILITY ASSESSMENT */}
        {activeTab === 'assessment' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <span className={mode === 'wireframe' ? 'text-slate-400' : 'text-violet-400'}>
                  [WIRE-03]
                </span>
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Automated Eligibility &amp; Reason Analysis Workflow
                </span>
              </div>
              <span className="text-[10px] text-slate-500">Progressive Disclosure Step</span>
            </div>

            {/* Stepper Header */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
              <div className="p-2 rounded bg-violet-600/30 border border-violet-500/40 text-white">
                1. Academic Profile
              </div>
              <div className="p-2 rounded bg-white/5 text-slate-400">
                2. Financial &amp; Category
              </div>
              <div className="p-2 rounded bg-white/5 text-slate-400">
                3. Evaluation Report
              </div>
            </div>

            {/* Diagnostic Card */}
            <div className={`p-4 rounded-xl border ${mode === 'wireframe' ? 'border-dashed border-slate-600 bg-slate-800/30' : 'bg-[#141A29] border-white/10'}`}>
              <div className="flex items-center justify-between text-xs font-semibold text-white mb-2">
                <span>Rule Verification Pipeline:</span>
                <span className="text-emerald-400 font-mono">Pass (Score: 94/100)</span>
              </div>
              <div className="space-y-2 text-[11px] text-slate-300">
                <div className="flex items-center justify-between p-2 rounded bg-black/30 border border-white/5">
                  <span>Minimum GPA &gt;= 7.5</span>
                  <span className="text-emerald-400 font-mono">✓ Verified (Current: 8.2)</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-black/30 border border-white/5">
                  <span>Family Income Ceiling</span>
                  <span className="text-emerald-400 font-mono">✓ Verified (Under Bracket)</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footnote */}
      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
        <span>Figma Wireframe &amp; Interactive UI Blueprint Placeholder</span>
        <span className="text-violet-400 font-mono">UniScholar UX Specification</span>
      </div>
    </div>
  );
};
