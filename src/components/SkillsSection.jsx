import {
  UserCheck,
  Cpu,
  Briefcase,
  MessagesSquare,
  Bot,
  Sparkles,
  Code2,
  Workflow,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const categoryIcons = {
  'personal-professional': UserCheck,
  'modern-tech': Cpu,
  business: Briefcase,
  communication: MessagesSquare,
  'artificial-intelligence': Bot,
  'generative-ai': Sparkles,
  'web-development': Code2,
  'digital-productivity': Workflow,
};

const accentStyles = {
  cyan: {
    icon: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/25',
    pill: 'bg-cyan-500/10 text-cyan-200 border-cyan-400/20 hover:border-cyan-300/40',
    dot: 'bg-cyan-400',
  },
  indigo: {
    icon: 'text-indigo-300 bg-indigo-400/10 border-indigo-400/25',
    pill: 'bg-indigo-500/10 text-indigo-200 border-indigo-400/20 hover:border-indigo-300/40',
    dot: 'bg-indigo-400',
  },
  violet: {
    icon: 'text-purple-300 bg-purple-400/10 border-purple-400/25',
    pill: 'bg-purple-500/10 text-purple-200 border-purple-400/20 hover:border-purple-300/40',
    dot: 'bg-purple-400',
  },
  teal: {
    icon: 'text-teal-300 bg-teal-400/10 border-teal-400/25',
    pill: 'bg-teal-500/10 text-teal-200 border-teal-400/20 hover:border-teal-300/40',
    dot: 'bg-teal-400',
  },
};

export default function SkillsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto reveal-section ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="Capabilities & Focus"
          title="Skills & Core Competencies"
          subtitle="A comprehensive overview across technical, AI, professional, and product capabilities."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = categoryIcons[cat.id] || Sparkles;
            const theme = accentStyles[cat.accent] || accentStyles.cyan;

            return (
              <div
                key={cat.id}
                className="cosmic-card cosmic-card-hover rounded-2xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${theme.icon}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-white group-hover:text-cyan-200 transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">{cat.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${theme.pill}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
