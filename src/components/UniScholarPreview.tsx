import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Sparkles, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  AlertCircle,
  FileText
} from 'lucide-react';

export const UniScholarPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'discovery' | 'eligibility' | 'details'>('dashboard');

  return (
    <div className="relative w-full rounded-2xl bg-[#090D16] border border-white/10 overflow-hidden shadow-2xl flex flex-col group">
      {/* Chrome Window Header */}
      <div className="bg-[#111726] px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 select-none">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          <div className="hidden sm:flex items-center gap-1.5 ml-2 px-3 py-1 rounded-md bg-[#080C14] border border-white/5 text-[11px] font-mono text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300">unischolar.vercel.app</span>
            <span className="text-slate-500">/{activeTab}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-violet-300 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded">
            Interactive UI
          </span>
          <a
            href="https://unischolar.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-violet-400 hover:text-white flex items-center gap-1 font-medium transition-colors"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Screen Selector Tabs */}
      <div className="bg-[#0C111E] px-3 py-2 border-b border-white/5 flex items-center gap-1 overflow-x-auto scrollbar-none">
        {[
          { id: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard },
          { id: 'discovery', label: 'Scholarship Discovery', icon: Search },
          { id: 'eligibility', label: 'Eligibility Prediction', icon: Sparkles },
          { id: 'details', label: 'Scholarship Details', icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-violet-600/30 text-white border border-violet-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-violet-400' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Screen Content Canvas */}
      <div className="p-4 sm:p-6 bg-gradient-to-b from-[#0A0D15] via-[#0D121F] to-[#0A0D15] min-h-[380px] sm:min-h-[430px] flex flex-col justify-between">
        
        {/* VIEW 1: STUDENT DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            {/* Top Student Welcome Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#131929] border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 font-bold text-sm">
                  IK
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>Welcome back, Indal</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                      Profile 95% Verified
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">Parul University • B.Tech CSE (Final Year)</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-right">
                <div className="text-[11px] font-mono text-slate-400">
                  <span className="text-emerald-400 font-semibold">14 Matched Grants</span>
                  <div className="text-[10px] text-slate-500">Auto-filtered by criteria</div>
                </div>
              </div>
            </div>

            {/* Metric KPI Widgets */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-[#111726] border border-white/5">
                <div className="text-[10px] uppercase font-mono text-slate-400">Eligible Grants</div>
                <div className="text-lg font-bold text-white mt-0.5">14</div>
                <div className="text-[10px] text-emerald-400 mt-0.5">3 High Priority</div>
              </div>
              <div className="p-3 rounded-xl bg-[#111726] border border-white/5">
                <div className="text-[10px] uppercase font-mono text-slate-400">Potential Aid</div>
                <div className="text-lg font-bold text-violet-400 mt-0.5">₹1.85L</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Annual Max</div>
              </div>
              <div className="p-3 rounded-xl bg-[#111726] border border-white/5">
                <div className="text-[10px] uppercase font-mono text-slate-400">Applications</div>
                <div className="text-lg font-bold text-cyan-400 mt-0.5">4</div>
                <div className="text-[10px] text-amber-400 mt-0.5">1 Deadline Soon</div>
              </div>
            </div>

            {/* Matched Grant Recommendation Card */}
            <div className="p-3.5 rounded-xl bg-[#141C2E] border border-violet-500/25 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white">National Merit STEM Fellowship</span>
                    <span className="text-[10px] font-mono bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 rounded-full">
                      94% Match Score
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Ministry of Education • ₹50,000 / year • Deadline: 14 Days
                  </p>
                </div>
                <button 
                  onClick={() => setActiveTab('details')}
                  className="px-2.5 py-1 text-[11px] rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-medium flex items-center gap-1 transition-colors"
                >
                  <span>Review</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              {/* Match Criteria Checklist */}
              <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300 pt-1 border-t border-white/5 font-mono">
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3 h-3" /> Min CGPA &gt;= 7.5 (Current: 8.2)
                </span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3 h-3" /> Degree: B.Tech CSE (Valid)
                </span>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: SCHOLARSHIP DISCOVERY */}
        {activeTab === 'discovery' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            {/* Search and Filters Bar */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111726] border border-white/10">
                <Search className="w-4 h-4 text-violet-400 shrink-0" />
                <span className="text-xs text-slate-300 flex-1">Search engineering scholarships, state grants, merit aid...</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                  128 Available
                </span>
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto text-[10px] pb-1 font-mono">
                <span className="px-2 py-1 rounded bg-violet-600 text-white font-semibold">All Categories</span>
                <span className="px-2 py-1 rounded bg-[#111726] text-slate-300 border border-white/5">Merit Based</span>
                <span className="px-2 py-1 rounded bg-[#111726] text-slate-300 border border-white/5">Technical / STEM</span>
                <span className="px-2 py-1 rounded bg-[#111726] text-slate-300 border border-white/5">Gujarat State</span>
                <span className="px-2 py-1 rounded bg-[#111726] text-slate-300 border border-white/5">&gt; ₹40,000</span>
              </div>
            </div>

            {/* Scholarship Listing Items */}
            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-[#131929] border border-white/5 flex items-center justify-between hover:border-violet-500/30 transition-colors">
                <div>
                  <div className="text-xs font-semibold text-white flex items-center gap-2">
                    <span>Pragati Scheme for Technical Education</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-mono">Eligible</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">AICTE • ₹50,000/yr • Min 70% in Higher Secondary</div>
                </div>
                <span className="text-xs font-bold text-violet-400 font-mono">92% Match</span>
              </div>

              <div className="p-3 rounded-xl bg-[#131929] border border-white/5 flex items-center justify-between hover:border-violet-500/30 transition-colors">
                <div>
                  <div className="text-xs font-semibold text-white flex items-center gap-2">
                    <span>Post-Matric Scholarship for SC/ST/OBC</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-mono">Eligible</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Govt of Gujarat • Tuition + Maintenance Allowance</div>
                </div>
                <span className="text-xs font-bold text-violet-400 font-mono">88% Match</span>
              </div>

              <div className="p-3 rounded-xl bg-[#131929] border border-white/5 flex items-center justify-between opacity-80">
                <div>
                  <div className="text-xs font-semibold text-white flex items-center gap-2">
                    <span>Central Sector Scheme for College Students</span>
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded font-mono">Review Req.</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Ministry of Higher Education • ₹20,000/yr</div>
                </div>
                <span className="text-xs font-bold text-amber-400 font-mono">74% Match</span>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: ELIGIBILITY PREDICTION */}
        {activeTab === 'eligibility' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="p-3.5 rounded-xl bg-[#131929] border border-violet-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-violet-600/20 text-violet-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Automated Eligibility Evaluation</h5>
                    <p className="text-[10px] text-slate-400">Rule-based scoring &amp; rejection reason analysis</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                  Calculated: Eligible (94%)
                </span>
              </div>

              {/* Progress Confidence Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>Match Confidence</span>
                  <span className="text-violet-400">94 / 100</span>
                </div>
                <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-500 via-indigo-400 to-emerald-400 w-[94%]" />
                </div>
              </div>

              {/* Rule Breakdown Checklist */}
              <div className="space-y-1.5 text-[11px] pt-1 border-t border-white/5">
                <div className="flex items-center justify-between p-2 rounded bg-black/30 border border-white/5">
                  <span className="text-slate-300">Academic Standing (Min 75% / CGPA 7.5)</span>
                  <span className="text-emerald-400 font-mono text-[10px] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Met (CGPA 8.2)
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-black/30 border border-white/5">
                  <span className="text-slate-300">Family Income Verification Ceiling</span>
                  <span className="text-emerald-400 font-mono text-[10px] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Within Limit (&lt; ₹6 LPA)
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-black/30 border border-white/5">
                  <span className="text-slate-300">State Domicile Requirement</span>
                  <span className="text-emerald-400 font-mono text-[10px] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Gujarat State Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Rejection Reason Transparency Box */}
            <div className="p-3 rounded-xl bg-violet-950/20 border border-violet-500/20 flex items-start gap-2.5 text-xs text-slate-300">
              <AlertCircle className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-[11px]">Rejection Reason Analysis:</strong>
                <p className="text-[10px] text-slate-400 leading-relaxed mt-0.5">
                  Zero disqualifying conditions detected. Profile meets all statutory criteria for direct grant submission.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: SCHOLARSHIP DETAILS */}
        {activeTab === 'details' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="p-4 rounded-xl bg-[#131929] border border-white/10 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-violet-400 font-semibold">
                    Grant Specification
                  </span>
                  <h4 className="text-sm font-bold text-white mt-0.5">National Merit STEM Fellowship (2025)</h4>
                  <p className="text-[11px] text-slate-400">Department of Higher Education, Govt. of India</p>
                </div>
                <span className="text-sm font-extrabold text-emerald-400 font-mono">₹50,000 / yr</span>
              </div>

              {/* Highlights Matrix */}
              <div className="grid grid-cols-3 gap-2 text-[10px] font-mono pt-2 border-t border-white/5">
                <div className="p-2 rounded bg-black/30 border border-white/5">
                  <div className="text-slate-400">Disbursement</div>
                  <div className="text-white font-semibold mt-0.5">Direct to Bank (DBT)</div>
                </div>
                <div className="p-2 rounded bg-black/30 border border-white/5">
                  <div className="text-slate-400">Duration</div>
                  <div className="text-white font-semibold mt-0.5">4 Years Full Degree</div>
                </div>
                <div className="p-2 rounded bg-black/30 border border-white/5">
                  <div className="text-slate-400">Application Mode</div>
                  <div className="text-violet-300 font-semibold mt-0.5">Single-Click Portal</div>
                </div>
              </div>

              {/* Required Documents Checklist */}
              <div className="space-y-1.5 text-xs">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Document Readiness:</span>
                <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">✓ 10th &amp; 12th Marks Sheet</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">✓ College Enrollment Letter</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">✓ Income Certificate</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">Official Portal: https://scholarships.gov.in</span>
                <a
                  href="https://unischolar.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-semibold flex items-center gap-1 shadow-md hover:from-violet-500 hover:to-indigo-500 transition-all"
                >
                  <span>Launch Application Flow</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Interactive Nav Cue */}
        <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400 select-none">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-violet-400" />
            <span>Interactive multi-view prototype preview</span>
          </span>
          <span className="text-violet-400 font-mono text-[10px]">
            React 18 • Tailwind CSS • MERN
          </span>
        </div>

      </div>
    </div>
  );
};
