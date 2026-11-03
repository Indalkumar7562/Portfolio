import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  BookOpen, 
  CheckCircle2
} from 'lucide-react';
import { PROFILE } from '../data/profile';

export const Education: React.FC = () => {
  const edu = PROFILE.education;

  return (
    <section id="education" className="py-24 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold mb-2 flex items-center gap-2">
            <span>05 — ACADEMIC FOUNDATION &amp; TRAINING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Formal computer science engineering education providing solid algorithmic grounding and system architectural fundamentals.
          </p>
        </div>

        {/* Education Timeline Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-[#111622]/90 border border-white/10 p-6 sm:p-10 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle accent border top */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Degree & Institution */}
            <div className="lg:col-span-5 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                <GraduationCap className="w-6 h-6" />
              </div>

              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 mb-2">
                  {edu.status}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  {edu.degree} in {edu.field}
                </h3>
                <p className="text-base text-violet-300 font-medium mt-1">
                  {edu.institution}
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span>{edu.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <span>Expected Graduation: {edu.expectedGraduation}</span>
                </div>
              </div>
            </div>

            {/* Coursework & Highlights */}
            <div className="lg:col-span-7 space-y-5 lg:border-l lg:border-white/10 lg:pl-8">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <span>Curriculum &amp; Engineering Focus</span>
                </h4>
                <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                  {edu.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coursework Badges */}
              <div className="pt-2">
                <h5 className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Core Computer Science Subjects:
                </h5>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  {[
                    "Data Structures & Algorithms",
                    "Database Management Systems",
                    "Object-Oriented Programming",
                    "Web Engineering & Systems",
                    "Software Engineering Principles",
                    "Operating Systems & Networks"
                  ].map((sub) => (
                    <span
                      key={sub}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-slate-300"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
