import { useState } from 'react';
import { Award, Trophy, Bookmark, Sparkles, PlusCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ACHIEVEMENT_CATEGORIES, ACHIEVEMENTS_ITEMS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AchievementsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, isVisible } = useScrollReveal();

  const filteredItems =
    activeCategory === 'All'
      ? ACHIEVEMENTS_ITEMS
      : ACHIEVEMENTS_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="achievements" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto reveal-section ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="Milestones & Goals"
          title="Achievements & Credentials"
          subtitle="A dedicated space tracking certifications, hackathon participation, specialized courses, awards, and upcoming milestones."
        />

        {/* Category filter tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {ACHIEVEMENT_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-400/20 to-indigo-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_18px_rgba(34,211,238,0.2)]'
                    : 'bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/[0.08] border border-white/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Achievement cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="cosmic-card cosmic-card-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-400/25">
                    <Trophy className="w-3 h-3" aria-hidden="true" />
                    {item.category}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">{item.date}</span>
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-cyan-200/90 mb-3">{item.issuer}</p>
                <p className="text-sm text-slate-300/90 leading-relaxed">{item.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400">Status</span>
                <span className="font-medium text-slate-200 inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Future expansion note banner */}
        <div className="mt-10 p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-indigo-950/30 to-purple-950/40 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center shrink-0">
              <PlusCircle className="w-5 h-5 text-cyan-300" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                Extendable Milestones System
              </p>
              <p className="text-xs text-slate-300">
                Easily append new certificates, hackathons, and awards in{' '}
                <code className="text-cyan-300 font-mono">portfolioData.js</code>.
              </p>
            </div>
          </div>
          <span className="shrink-0 text-xs font-mono text-cyan-300 bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-400/20">
            Open for New Milestones
          </span>
        </div>
      </div>
    </section>
  );
}
