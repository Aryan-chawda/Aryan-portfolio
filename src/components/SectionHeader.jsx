import { Sparkles } from 'lucide-react';

export default function SectionHeader({ eyebrow, title, subtitle, align = 'center' }) {
  const alignmentClasses =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <div className={`flex flex-col max-w-2xl mb-12 sm:mb-14 ${alignmentClasses}`}>
      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.18em] text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-slate-300/90 text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
