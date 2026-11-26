import { Microscope, Sparkles, Code2, Rocket } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const iconMap = {
  teal: Microscope,
  indigo: Sparkles,
  cyan: Code2,
  violet: Rocket,
};

const accentStyles = {
  teal: 'text-teal-300 bg-teal-400/10 border-teal-400/25',
  indigo: 'text-indigo-300 bg-indigo-400/10 border-indigo-400/25',
  cyan: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/25',
  violet: 'text-purple-300 bg-purple-400/10 border-purple-400/25',
};

export default function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto reveal-section ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="About Me"
          title="Bridging Life Sciences & Modern Technology"
          subtitle="A curious BSc Biotechnology student building practical skills in Artificial Intelligence, Generative AI, and Web Development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Narrative card */}
          <div className="lg:col-span-5 cosmic-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-300 mb-3">
                Student Profile
              </p>
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                Science-Minded. Tech-Driven.
              </h3>
              <p className="text-slate-300 leading-relaxed text-base">
                {PERSONAL_INFO.aboutSummary}
              </p>
              <p className="mt-4 text-slate-300/90 leading-relaxed text-base">
                Based in <span className="text-white font-medium">{PERSONAL_INFO.location}</span> and
                studying at{' '}
                <span className="text-cyan-300 font-medium">{PERSONAL_INFO.college}</span>, I enjoy
                combining structured biological curiosity with hands-on software creation—turning
                new ideas into clean, useful web projects.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-2.5">
              {['BSc Biotechnology', 'AI Explorer', 'Web Developer', 'Lifelong Learner'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.05] border border-white/10 text-slate-200"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          {/* 4 highlight cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ABOUT_HIGHLIGHTS.map((item) => {
              const Icon = iconMap[item.accent] || Sparkles;
              const badgeStyle = accentStyles[item.accent] || accentStyles.cyan;
              return (
                <div
                  key={item.title}
                  className="cosmic-card cosmic-card-hover rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${badgeStyle}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300/90 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
