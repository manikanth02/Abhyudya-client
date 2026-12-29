import { ArrowRight, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NASHA_MUKTI_DATA } from '../data/nashaMukti';
import { Reveal } from './Reveal';

interface NashaMuktiSectionProps {
  isLoggedIn: boolean;
  onJoinMovement: () => void;
}

const MOVEMENT_STAGES = [
  {
    step: '01 – THE STRUGGLE',
    copy: 'Recognise what holds you back.',
    labelClass: 'text-slate-300',
    dividerClass: 'from-slate-500/35 via-saffron-400/50 to-amber-300/50',
    textClass: 'text-slate-200',
  },
  {
    step: '02 – THE TURNING POINT',
    copy: 'Choose a different path.',
    labelClass: 'text-amber-300',
    dividerClass: 'from-saffron-400/55 to-emerald-300/50',
    textClass: 'text-slate-100',
  },
  {
    step: '03 – FREEDOM',
    copy: 'Reclaim your mind. Rediscover your purpose.',
    labelClass: 'text-emerald-300',
    dividerClass: '',
    textClass: 'text-white font-semibold',
  },
] as const;

export function NashaMuktiSection({
  isLoggedIn,
  onJoinMovement,
}: NashaMuktiSectionProps) {
  return (
    <section
      id="nasha-mukti"
      aria-labelledby="nasha-mukti-heading"
      className="relative overflow-hidden bg-abhyudaya-nasha-mukti text-white"
    >
      {/* Restored Cinematic Dotted Circular Geometry & Subtle Golden Horizon Lines (Static) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-50"
      >
        <defs>
          <linearGradient id="nmBeamGrad" x1="18%" y1="68%" x2="92%" y2="20%">
            <stop offset="0%" stopColor="rgba(59,130,246,0.04)" />
            <stop offset="48%" stopColor="rgba(241,90,36,0.22)" />
            <stop offset="100%" stopColor="rgba(252,211,77,0.34)" />
          </linearGradient>
          <linearGradient id="nmFadeMask" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(148,163,184,0.18)" />
            <stop offset="45%" stopColor="rgba(247,166,28,0.44)" />
            <stop offset="100%" stopColor="rgba(252,211,77,0.7)" />
          </linearGradient>
        </defs>

        {/* Intentional Dotted Circular Outlines (Subtle Depth on Left/Upper Canvas) */}
        <g fill="none" stroke="rgba(213,161,58,0.18)" strokeWidth="1.35">
          <circle cx="170" cy="210" r="100" strokeDasharray="5 8" />
          <circle cx="170" cy="210" r="158" strokeDasharray="3 10" />
          <circle cx="170" cy="210" r="224" strokeDasharray="2 12" stroke="rgba(148,163,184,0.16)" />
        </g>

        {/* Atmospheric Light Sweep & Subtle Golden Horizon Arcs */}
        <polygon points="340,490 1440,105 1440,660" fill="url(#nmBeamGrad)" opacity="0.38" />
        <path
          d="M110,545 C470,500 790,375 1440,175"
          fill="none"
          stroke="url(#nmFadeMask)"
          strokeWidth="1.9"
        />
        <path
          d="M210,595 C560,550 880,435 1440,280"
          fill="none"
          stroke="url(#nmFadeMask)"
          strokeWidth="1.3"
          opacity="0.65"
        />
      </svg>

      {/* Smooth Cream Ground Blend into Timeless Wisdom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-b from-transparent to-[#FAF7F2]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-24 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32 relative z-10">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] mb-6 sm:mb-8">
            <span className="text-saffron-400">{NASHA_MUKTI_DATA.eyebrow}</span>
            <span className="text-white/25 hidden sm:inline">•</span>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-wider text-slate-300 bg-white/[0.06] border border-white/15 rounded-full px-3.5 py-1 backdrop-blur-sm">
              <span className="text-slate-300">Struggle</span>
              <span className="text-saffron-400">→</span>
              <span className="text-amber-200">Turning Point</span>
              <span className="text-saffron-400">→</span>
              <span className="text-white font-extrabold">Freedom</span>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Story & Highlighted Message Card */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal delayMs={60}>
              <div className="space-y-3">
                <h2
                  id="nasha-mukti-heading"
                  className="text-3xl sm:text-5xl lg:text-[3.35rem] font-black tracking-tight leading-[1.06] uppercase text-white"
                >
                  YOU WERE MADE{' '}
                  <span className="text-abhyudaya-gradient block sm:inline">
                    FOR MORE.
                  </span>
                </h2>

                <p className="font-editorial italic text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-amber-200 leading-snug uppercase tracking-wide">
                  DON&apos;T LET A HABIT DECIDE YOUR FUTURE.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={110}>
              <div className="space-y-2 text-sm sm:text-lg text-slate-200 leading-relaxed max-w-xl border-l-2 border-saffron-400/80 pl-4 sm:pl-5">
                <p>The pressure. The cravings. The endless scrolling.</p>
                <p className="font-extrabold text-white text-base sm:text-xl">
                  You can break the cycle.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="rounded-3xl bg-white/[0.08] border border-white/15 backdrop-blur-md p-5 sm:p-6 max-w-xl shadow-lg">
                <p className="text-sm sm:text-lg font-extrabold tracking-wide text-amber-300 uppercase leading-snug">
                  BREAK FREE. RECLAIM YOUR MIND. REDISCOVER YOUR PURPOSE.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={200}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  to="/sankalps/nasha-mukti"
                  className="w-full sm:w-auto min-h-[52px] px-6 sm:px-7 py-3.5 rounded-2xl bg-abhyudaya-cta text-white font-extrabold text-sm sm:text-base shadow-xl shadow-orange-600/30 hover:scale-[1.01] active:scale-[0.99] transition inline-flex items-center justify-center gap-2.5"
                >
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>{NASHA_MUKTI_DATA.exploreCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>

                <button
                  type="button"
                  onClick={onJoinMovement}
                  className="w-full sm:w-auto min-h-[52px] px-6 sm:px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/[0.16] border border-white/25 text-white font-extrabold text-sm sm:text-base active:scale-[0.99] transition inline-flex items-center justify-center gap-2.5 backdrop-blur-sm"
                >
                  <span>
                    {isLoggedIn
                      ? 'View Movement Membership'
                      : NASHA_MUKTI_DATA.joinCta}
                  </span>
                  <ArrowRight className="w-4 h-4 text-amber-300 shrink-0" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Glass Card: Three Concise Stages */}
          <Reveal delayMs={140} className="lg:col-span-5">
            <div className="rounded-3xl bg-white/[0.06] border border-white/15 p-6 sm:p-7 space-y-5 backdrop-blur-md shadow-xl">
              {MOVEMENT_STAGES.map((stage) => (
                <div key={stage.step} className="space-y-4">
                  <div className="space-y-1">
                    <span
                      className={`text-[11px] font-extrabold uppercase tracking-[0.16em] ${stage.labelClass}`}
                    >
                      {stage.step}
                    </span>
                    <p className={`text-sm sm:text-base leading-relaxed ${stage.textClass}`}>
                      {stage.copy}
                    </p>
                  </div>
                  {stage.dividerClass && (
                    <div className={`h-px bg-gradient-to-r ${stage.dividerClass}`} />
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
