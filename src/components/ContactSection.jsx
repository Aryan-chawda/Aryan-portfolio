import { useState } from 'react';
import { Mail, Linkedin, Github, Send, Copy, Check, MessageSquare, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [statusMessage, setStatusMessage] = useState('');
  const { ref, isVisible } = useScrollReveal();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${encodeURIComponent(PERSONAL_INFO.email)}?subject=${encodeURIComponent(
      formData.subject || `Message from ${formData.name || 'Portfolio Visitor'}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setStatusMessage('Opening your mail client to send the message directly to Aryan...');
    setTimeout(() => setStatusMessage(''), 6000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto reveal-section ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Connect & Collaborate"
          subtitle="Interested in collaborating, biotech discussions, or building tech projects together? Reach out directly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct channels card */}
          <div className="lg:col-span-5 cosmic-card rounded-3xl p-7 sm:p-9 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-300 mb-2">
                Direct Channels
              </p>
              <h3 className="font-display text-2xl font-bold text-white">
                Contact Information
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Feel free to email me directly or connect with me across professional networks.
              </p>
            </div>

            {/* Email item */}
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-cyan-300" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Email Address</p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-semibold text-white hover:text-cyan-300 transition-colors break-all"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-cyan-200 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Social link buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                href={PERSONAL_INFO.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-indigo-400/40 transition-all flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center shrink-0">
                  <Linkedin className="w-5 h-5 text-indigo-300" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">LinkedIn</p>
                  <p className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                    {PERSONAL_INFO.linkedin.label}
                  </p>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/40 transition-all flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center shrink-0">
                  <Github className="w-5 h-5 text-cyan-300" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">GitHub</p>
                  <p className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {PERSONAL_INFO.github.label}
                  </p>
                </div>
              </a>
            </div>

            {/* Location pill */}
            <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>
                Based in <strong className="text-slate-200">{PERSONAL_INFO.location}</strong> • Student at{' '}
                <strong className="text-slate-200">{PERSONAL_INFO.college}</strong>
              </span>
            </div>
          </div>

          {/* Quick message form (client-side mailto trigger, zero unnecessary backend) */}
          <div className="lg:col-span-7 cosmic-card rounded-3xl p-7 sm:p-9">
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                Quick Message
              </span>
              <h3 className="font-display text-2xl font-bold text-white">Send Me a Message</h3>
              <p className="text-sm text-slate-300 mt-1">
                Fills out your default email composer directly with no account required.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Project Collaboration / Biotech Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your note here..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 hover:from-cyan-200 hover:to-indigo-200 shadow-[0_0_24px_rgba(34,211,238,0.3)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Send Message via Email
              </button>

              {statusMessage && (
                <p className="text-xs text-center text-cyan-300 pt-2 animate-pulse">
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
