import { ArrowUpRight, Github, FolderGit2, Check } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROJECTS_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProjectsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto reveal-section ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="Practical Work"
          title="Featured Projects"
          subtitle="Explore hands-on digital builds combining web development, AI integration, and student productivity workflows."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {PROJECTS_DATA.map((proj) => (
            <article
              key={proj.id}
              className="cosmic-card cosmic-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between group"
            >
              <div>
                {/* Header row: category + badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                    {proj.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-400/10 border border-emerald-400/30 text-emerald-300">
                    {proj.status}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors mb-3">
                  {proj.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  {proj.shortDescription}
                </p>

                {/* Key highlights */}
                <div className="mb-5 space-y-2">
                  {proj.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300/85">
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                  {proj.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-white/[0.04] border border-white/10 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                <a
                  href={proj.liveUrl}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-300 to-indigo-300 hover:from-cyan-200 hover:to-indigo-200 shadow-[0_0_18px_rgba(34,211,238,0.25)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  View Project
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  aria-label={`View ${proj.title} on GitHub`}
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  Code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
