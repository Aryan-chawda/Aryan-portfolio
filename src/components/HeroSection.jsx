import { ArrowRight, Mail, MapPin, GraduationCap, Cpu, Dna, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left column: Hero introduction */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/15 backdrop-blur-md mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {PERSONAL_INFO.college}
            </span>
            <span className="text-slate-500 text-xs">•</span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-indigo-300" aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          <p className="text-sm sm:text-base font-mono uppercase tracking-[0.2em] text-cyan-300/90 mb-3">
            Hello, I&apos;m
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold tracking-tight text-white leading-[1.08]">
            <span className="text-cosmic-gradient">{PERSONAL_INFO.name}</span>
          </h1>

          <div className="mt-4 inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-purple-500/15 border border-cyan-400/30">
            <GraduationCap className="w-5 h-5 text-cyan-300 shrink-0" aria-hidden="true" />
            <span className="font-display text-base sm:text-xl font-semibold tracking-wide text-slate-100">
              {PERSONAL_INFO.roleBadge}
            </span>
          </div>

          <p className="mt-6 text-base sm:text-lg text-slate-300/95 leading-relaxed max-w-2xl">
            {PERSONAL_INFO.heroIntro}
          </p>

          {/* Primary CTA buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 hover:from-cyan-200 hover:to-indigo-200 shadow-[0_0_28px_rgba(34,211,238,0.32)] hover:shadow-[0_0_38px_rgba(34,211,238,0.5)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              View Projects
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-100 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-cyan-400/40 backdrop-blur-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Mail className="w-4 h-4 text-cyan-300" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          {/* Quick domain pills */}
          <div className="mt-10 pt-7 border-t border-white/10 w-full max-w-xl grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">Domain</p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-white">Biotechnology</p>
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">Tech Focus</p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-cyan-300">AI &amp; Web Dev</p>
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">University</p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-indigo-200">JECRC</p>
            </div>
          </div>
        </div>

        {/* Right column: Cosmic Biotech × AI Orbital Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md cosmic-card rounded-3xl p-6 sm:p-8 overflow-hidden animate-float-slow">
            {/* Inner nebula accents */}
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-cyan-400/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -left-20 w-52 h-52 rounded-full bg-purple-500/15 blur-3xl"
            />

            {/* Orbital illustration */}
            <div className="relative mx-auto w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center my-2">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-cyan-400/30 animate-spin-slow">
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_16px_#22d3ee]" />
              </div>

              {/* Middle ring */}
              <div className="absolute inset-6 rounded-full border border-indigo-400/30 animate-spin-reverse">
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_14px_#c084fc]" />
              </div>

              {/* Core sphere */}
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-cyan-500/25 via-indigo-500/25 to-purple-600/30 border border-white/20 flex flex-col items-center justify-center shadow-[0_0_45px_rgba(56,189,248,0.22)]">
                <Dna className="w-10 h-10 text-cyan-300 mb-1" aria-hidden="true" />
                <span className="text-[11px] font-mono uppercase tracking-widest text-slate-200">
                  Bio × AI
                </span>
              </div>

              {/* Floating satellite badges */}
              <div className="absolute top-5 -left-2 px-2.5 py-1 rounded-lg bg-[#070b1e]/90 border border-cyan-400/30 text-[11px] font-medium text-cyan-200 flex items-center gap-1.5 shadow-lg">
                <Cpu className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
                Gen AI
              </div>
              <div className="absolute bottom-6 -right-2 px-2.5 py-1 rounded-lg bg-[#070b1e]/90 border border-purple-400/30 text-[11px] font-medium text-purple-200 flex items-center gap-1.5 shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-purple-300" aria-hidden="true" />
                Web Dev
              </div>
            </div>

            {/* Profile mini summary */}
            <div className="relative mt-4 pt-5 border-t border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-400">Discipline</span>
                <span className="font-medium text-slate-100">B.Sc. Biotechnology</span>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-400">Institution</span>
                <span className="font-medium text-cyan-300">JECRC University</span>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-400">Location</span>
                <span className="font-medium text-slate-100">Jaipur, India</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
