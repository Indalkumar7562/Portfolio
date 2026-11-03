import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  ExternalLink,
  MessageSquare,
  Loader2
} from 'lucide-react';
import { PROFILE } from '../data/profile';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
  }>({
    type: 'idle',
    message: ''
  });

  const [copiedEmail, setCopiedEmail] = useState(false);

  // Dynamic API URL from environment variable or proxy fallback
  const rawApiUrl = import.meta.env.VITE_API_URL || '/api';
  const apiUrl = rawApiUrl.endsWith('/') ? rawApiUrl.slice(0, -1) : rawApiUrl;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.social.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'idle', message: '' });

    // Client-side validation
    if (!formData.name.trim()) {
      setStatus({ type: 'error', message: 'Please enter your name.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setStatus({ type: 'error', message: 'Please provide a valid email address.' });
      return;
    }

    if (!formData.message.trim()) {
      setStatus({ type: 'error', message: 'Please write a message before sending.' });
      return;
    }

    setLoading(true);

    try {
      const endpoint = `${apiUrl}/contact`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || 'General Inquiry / Opportunity',
          message: formData.message.trim()
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          type: 'success',
          message: data.message || 'Thank you! Your message was received successfully. I will get back to you shortly.'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(data.error || 'Server rejected the submission.');
      }
    } catch (err: any) {
      console.warn('Backend API submission warning:', err);
      // Helpful fallback message if backend is off or network issue
      setStatus({
        type: 'error',
        message: 'Could not connect to the contact server right now. You can also reach me directly at indalkumar62073@gmail.com!'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative border-t border-white/5 bg-[#0A0D14]">
      {/* Background ambient light */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-violet-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold mb-2 flex items-center gap-2">
            <span>06 — GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Let's Build Something Meaningful.
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            I'm always excited to connect with teams building impactful products and solving complex engineering challenges.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Side: Contact Channels & Context */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-3xl bg-[#111622]/90 border border-white/10 p-7 shadow-xl space-y-6">
              
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-wider text-violet-400 font-semibold">
                  Direct Inquiries
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Let's Discuss Next Steps
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed pt-1">
                  Actively interviewing for frontend, UI/UX, and product engineering roles — particularly the UI / Frontend Engineer – Product &amp; UX Design role at Demandbase.
                </p>
              </div>

              {/* Email Card with 1-click copy */}
              <div className="p-4 rounded-2xl bg-[#0A0D14] border border-white/5 space-y-2">
                <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
                  <span>Direct Email</span>
                  <button
                    onClick={handleCopyEmail}
                    className="text-[11px] text-violet-400 hover:text-violet-300 font-mono flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
                <a
                  href={`mailto:${PROFILE.social.email}`}
                  className="text-sm font-mono text-white hover:text-violet-300 transition-colors block truncate"
                >
                  {PROFILE.social.email}
                </a>
              </div>

              {/* Social Channels */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Profiles &amp; Repositories:
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={PROFILE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-violet-500/30 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                      <Github className="w-4 h-4 text-violet-400 group-hover:scale-110 transition-transform" />
                      <span>GitHub</span>
                    </div>
                    <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-white" />
                  </a>

                  <a
                    href={PROFILE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-violet-500/30 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                      <Linkedin className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                      <span>LinkedIn</span>
                    </div>
                    <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-white" />
                  </a>
                </div>
              </div>

              {/* Current Status Pill */}
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 space-y-1">
                <div className="flex items-center gap-1.5 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Immediate Availability</span>
                </div>
                <p className="text-[11px] text-emerald-400/80 leading-normal">
                  Open to full-time engineering and product design roles, internships, and relocation.
                </p>
              </div>

            </div>
          </motion.div>

          {/* Right Side: Working Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl bg-[#111622]/90 border border-white/10 p-6 sm:p-9 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-violet-400" />
                  <span className="text-xs font-semibold text-white uppercase tracking-wider font-mono">
                    Send a Message
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">
                  Backed by Express.js API
                </span>
              </div>

              {/* Form Feedback Alert */}
              {status.type !== 'idle' && (
                <div
                  className={`p-4 rounded-xl text-xs flex items-start gap-3 border ${
                    status.type === 'success'
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                      : 'bg-red-500/15 border-red-500/30 text-red-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 space-y-1">
                    <p className="leading-relaxed">{status.message}</p>
                    {status.type === 'error' && (
                      <a
                        href={`mailto:${PROFILE.social.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(formData.message)}`}
                        className="inline-flex items-center gap-1 text-[11px] text-violet-300 underline pt-1"
                      >
                        <span>Send directly via Email Client</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Form Fields */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-medium text-slate-300">
                      Your Name <span className="text-violet-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0D14] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
                    />
                  </div>

                  {/* Email Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-medium text-slate-300">
                      Your Email <span className="text-violet-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0D14] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Subject Field */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-medium text-slate-300">
                    Subject / Project Topic
                  </label>
                  <input
                    type="text"
                    id="subject"
                    placeholder="Demandbase UI Role / Project Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D14] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
                  />
                </div>

                {/* Message Field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-medium text-slate-300">
                    Message <span className="text-violet-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Tell me about the role, your product, or what you are looking to build..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D14] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-600/30 transition-all flex items-center justify-center gap-2 transform active:scale-[0.99]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Transmitting Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-500 font-mono pt-1">
                  Messages are securely recorded to <code className="text-slate-400">backend/data/messages.json</code>
                </p>

              </form>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
