import { ArrowUp, Dna, Heart } from 'lucide-react';
import { PERSONAL_INFO, NAV_LINKS } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#02040e]/80 backdrop-blur-xl relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          {/* Brand & bio */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400/20 via-indigo-500/20 to-purple-500/25 border border-cyan-400/35 flex items-center justify-center shadow-[0_0_18px_rgba(34,211,238,0.2)]">
                <Dna className="w-4 h-4 text-cyan-300" aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-xl text-white">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              BSc Biotechnology Student at {PERSONAL_INFO.college}, {PERSONAL_INFO.location}.
              Passionate about bridging modern computing with life sciences.
            </p>
          </div>

          {/* Quick nav links */}
          <div className="md:col-span-4">
            <p className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-3">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="text-slate-400 hover:text-cyan-300 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Back to top + credentials */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between h-full gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
            </button>

            <p className="text-xs text-slate-500 md:text-right">
              Designed with cosmic theme &bull; Modern React &bull; Tailwind CSS
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" aria-hidden="true" /> for science &amp; technology.
          </p>
        </div>
      </div>
    </footer>
  );
}
