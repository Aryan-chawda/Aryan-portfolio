import { GraduationCap, Building2, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EDUCATION_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function EducationSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto reveal-section ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="Academic Background"
          title="Education & Scientific Foundation"
          subtitle="Building strong core biotechnology knowledge while integrating computational and technological disciplines."
        />

        <div className="max-w-4xl mx-auto cosmic-card rounded-3xl p-7 sm:p-10 border border-cyan-400/20 relative overflow-hidden">
          {/* Subtle cosmic accent orb */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-80 h-80 rounded-full bg-cyan-400/10 blur-[100px] pointer-events-none"
          />

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 mb-3">
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                Undergraduate Degree
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {EDUCATION_DATA.degree}
              </h3>
              <p className="mt-1.5 text-base sm:text-lg font-medium text-cyan-300 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                {EDUCATION_DATA.college}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.05] border border-white/10 font-mono">
                <Calendar className="w-3.5 h-3.5 text-indigo-300" aria-hidden="true" />
                {EDUCATION_DATA.year}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-purple-300" aria-hidden="true" />
                {EDUCATION_DATA.location}
              </span>
            </div>
          </div>

          <p className="mt-6 text-slate-300 leading-relaxed text-base sm:text-lg">
            {EDUCATION_DATA.summary}
          </p>

          {/* Relevant learning areas */}
          <div className="mt-8">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 mb-4">
              Relevant Learning Areas &amp; Coursework
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {EDUCATION_DATA.learningAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/30 transition-colors"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-sm text-slate-200 font-medium">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
