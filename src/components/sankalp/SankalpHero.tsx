import { ArrowDown, ArrowLeft, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SankalpData } from '../../data/sankalps';
import { SankalpIcon } from './SankalpIcon';

interface SankalpHeroProps {
  sankalp: SankalpData;
  onTakeSankalpClick: () => void;
  embedded?: boolean;
}

export function SankalpHero({
  sankalp,
  onTakeSankalpClick,
  embedded = false,
}: SankalpHeroProps) {
  return (
    <section
      className={`bg-abhyudaya-hero text-white relative overflow-hidden ${
        embedded ? 'rounded-3xl shadow-xl' : ''
      }`}
    >
      {/* Subtle chapter aura */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${sankalp.accentFrom}, transparent 70%)`,
        }}
      />

      <div
        className={`max-w-5xl mx-auto relative z-10 space-y-6 animate-fade-up ${
          embedded ? 'p-6 sm:p-10' : 'px-4 sm:px-6 py-12 sm:py-16'
        }`}
      >
        <Link
          to={embedded ? '/sankalps' : '/#nine-sankalps'}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" /> All Nine Sankalps
        </Link>

        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-extrabold tracking-widest uppercase text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Sankalp Chapter {sankalp.number} of 09
            </div>

            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                {sankalp.englishTitle}
              </h1>
              <p className="font-devanagari text-lg sm:text-xl font-semibold text-amber-200 mt-1">
                {sankalp.hindiTitle}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              &ldquo;{sankalp.heroMessage}&rdquo;
            </p>

            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-xs sm:text-sm text-white/95 max-w-xl">
              <span className="font-extrabold text-amber-300 uppercase tracking-wider mr-2">
                The Commitment:
              </span>
              {sankalp.commitment}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onTakeSankalpClick}
                className="px-7 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base text-white shadow-xl hover:scale-[1.01] transition inline-flex items-center gap-2"
                style={{
                  background: `linear-gradient(135deg, ${sankalp.accentFrom}, ${sankalp.accentTo})`,
                }}
              >
                Take This Sankalp
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Chapter Visual Emblem */}
          <div className="md:col-span-4 flex justify-center">
            <div
              className="w-44 h-44 sm:w-52 sm:h-52 rounded-[36px] flex flex-col items-center justify-center shadow-2xl border border-white/25 relative"
              style={{
                background: `linear-gradient(145deg, ${sankalp.accentFrom}, ${sankalp.accentTo})`,
              }}
            >
              <span className="absolute top-3 right-4 text-3xl font-black text-white/25">
                {sankalp.number}
              </span>
              <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3">
                <SankalpIcon iconKey={sankalp.icon} className="w-10 h-10 text-white" />
              </div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-white/90 px-3 text-center">
                {sankalp.englishTitle}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
