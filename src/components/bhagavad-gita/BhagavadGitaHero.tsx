import { ArrowRight, BookOpen, Compass, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TOTAL_GITA_CHAPTERS, TOTAL_GITA_VERSES } from '../../data/bhagavadGita';

interface BhagavadGitaHeroProps {
  embedded?: boolean;
  resumeChapterNumber: number;
  hasStarted: boolean;
}

export function BhagavadGitaHero({
  embedded = false,
  resumeChapterNumber,
  hasStarted,
}: BhagavadGitaHeroProps) {
  return (
    <section
      className={`bg-abhyudaya-hero text-white relative overflow-hidden ${
        embedded ? 'rounded-3xl shadow-xl' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 85% 24%, rgba(247, 166, 28, 0.22) 0%, rgba(241, 90, 36, 0.08) 38%, transparent 66%)',
        }}
      />

      <div
        className={`max-w-5xl mx-auto px-5 sm:px-8 ${
          embedded ? 'py-10 sm:py-12' : 'py-12 sm:py-16'
        } relative z-10`}
      >
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Guided by His Divine Grace A.C. Bhaktivedanta Swami Srila Prabhupada</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12]">
            Your Journey Through the{' '}
            <span className="text-abhyudaya-gradient">Bhagavad Gita</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
            Discover the timeless wisdom of Lord Krishna, one chapter at a time. Study all 18 chapters structured sequentially with verse ranges, key themes, and authentic Vedabase references.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-amber-200">
              <Layers className="w-3.5 h-3.5 text-amber-300" />
              {TOTAL_GITA_CHAPTERS} Chapters • 3 Parts
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-100">
              <Compass className="w-3.5 h-3.5 text-saffron-400" />
              {TOTAL_GITA_VERSES} Verses
            </span>
          </div>

          <div className="pt-2">
            <Link
              to={`/bhagavad-gita/chapter/${resumeChapterNumber}`}
              className="min-h-[46px] px-6 py-3 rounded-2xl bg-abhyudaya-cta text-white font-extrabold text-sm inline-flex items-center gap-2 shadow-xl shadow-orange-600/25 hover:brightness-105 transition"
            >
              <span>
                {hasStarted
                  ? `Continue Learning • Chapter ${resumeChapterNumber}`
                  : 'Start Learning • Chapter 1'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
