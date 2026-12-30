import { ArrowRight, Compass, HeartHandshake, Link2Off, Sunrise } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';

interface NashaMuktiSectionProps {
  isLoggedIn: boolean;
  onJoinMovement: () => void;
}

const NASHA_MUKTI_STAGES = [
  {
    code: '01 — RECOGNISE',
    description: "Understand what's controlling you.",
    icon: Link2Off,
  },
  {
    code: '02 — SEEK SUPPORT',
    description: 'Take the first step. You are not alone.',
    icon: HeartHandshake,
  },
  {
    code: '03 — REBUILD',
    description: 'Build healthier habits and purpose.',
    icon: Sunrise,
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
      className="relative z-10 -mt-14 sm:-mt-16 lg:-mt-[72px] overflow-hidden bg-abhyudaya-nasha-mukti text-white"
    >
      {/* Unified Atmospheric Dotted Circles & Diagonal Amber Light Sweeps (Static) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-60"
      >
        <defs>
          <linearGradient id="nmBeamGrad" x1="25%" y1="68%" x2="96%" y2="24%">
            <stop offset="0%" stopColor="rgba(59,130,246,0.02)" />
            <stop offset="50%" stopColor="rgba(241,90,36,0.18)" />
            <stop offset="100%" stopColor="rgba(252,211,77,0.32)" />
          </linearGradient>
          <linearGradient id="nmFadeMask" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(148,163,184,0.12)" />
            <stop offset="48%" stopColor="rgba(247,166,28,0.42)" />
            <stop offset="100%" stopColor="rgba(252,211,77,0.68)" />
          </linearGradient>
        </defs>

        {/* Subtle Dotted Circular Orbits on Left */}
        <g fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="1.3">
          <circle cx="145" cy="240" r="102" strokeDasharray="4 8" />
          <circle cx="145" cy="240" r="168" strokeDasharray="3 10" />
          <circle cx="145" cy="240" r="242" strokeDasharray="2 12" />
        </g>

        {/* Subtle Warm Amber Light Beam & Golden Lines */}
        <polygon points="360,540 1440,145 1440,700" fill="url(#nmBeamGrad)" opacity="0.42" />
        <path
          d="M120,625 C480,555 860,415 1440,210"
          fill="none"
          stroke="url(#nmFadeMask)"
          strokeWidth="1.6"
        />
        <path
          d="M250,670 C620,610 940,485 1440,340"
          fill="none"
          stroke="url(#nmFadeMask)"
          strokeWidth="1.1"
          opacity="0.55"
        />
      </svg>

      {/* Crisp Subtle Edge Transition into Cream Section Without Washing Out Buttons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-10 bg-gradient-to-b from-transparent to-[#FAF7F2]"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-20 relative z-10">
        {/* Centered Mission Header */}
        <Reveal>
          <div className="text-center max-w-4xl mx-auto space-y-2.5 sm:space-y-3">
            <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300/95">
              ABHYUDAYA 2027 • NASHA MUKTI MOVEMENT
            </p>

            <h2
              id="nasha-mukti-heading"
              className="text-2xl sm:text-4xl lg:text-[2.6rem] font-black tracking-tight leading-[1.1] uppercase"
            >
              <span className="block text-white">BREAK FREE FROM THE HABITS</span>
              <span className="block text-abhyudaya-gold mt-0.5">
                QUIETLY CONTROLLING YOUR MIND.
              </span>
            </h2>

            <p className="font-editorial italic text-xl sm:text-2xl font-semibold text-slate-200 leading-snug">
              Your life is bigger than your addiction.
            </p>
          </div>
        </Reveal>

        {/* Three Concise Stage Cards with Top-Centered Medallion Icons */}
        <Reveal delayMs={100}>
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-6">
            {NASHA_MUKTI_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div key={stage.code} className="relative flex flex-col">
                  {/* Subtle desktop directional arrow between cards */}
                  {idx < NASHA_MUKTI_STAGES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden md:flex items-center justify-center absolute -right-4 top-1/2 -translate-y-1/2 z-20 text-amber-200/80"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}

                  {/* Top-straddling circular icon medallion matching visual reference */}
                  <div className="relative flex-1 rounded-2xl bg-white/[0.06] border border-white/20 backdrop-blur-md pt-8 pb-6 px-5 shadow-lg text-center md:text-left">
                    <div className="w-11 h-11 rounded-full bg-[#132244] border border-amber-300/60 flex items-center justify-center text-amber-300 shadow-md absolute -top-5 left-1/2 -translate-x-1/2">
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-amber-300">
                        {stage.code}
                      </h3>
                      <p className="text-sm text-slate-100 leading-relaxed font-medium">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Standardized 2-Action CTA Row */}
        <Reveal delayMs={180}>
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-sm sm:max-w-none mx-auto">
            <Link
              to="/sankalps/nasha-mukti"
              className="w-full sm:w-auto min-h-[50px] sm:min-h-[52px] px-6 sm:px-7 py-3 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-abhyudaya-cta shadow-xl shadow-orange-600/30 hover:brightness-105 active:scale-[0.99] transition inline-flex items-center justify-center gap-2.5"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>Explore the Nasha Mukti Sankalp</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={onJoinMovement}
              className="w-full sm:w-auto min-h-[50px] sm:min-h-[52px] px-6 sm:px-7 py-3 rounded-2xl font-extrabold text-sm sm:text-base bg-[#FAF8F2] text-navy-950 hover:bg-white shadow-lg active:scale-[0.99] transition inline-flex items-center justify-center gap-2.5"
            >
              <span>
                {isLoggedIn ? 'View Movement Membership' : 'Join the Movement'}
              </span>
              <ArrowRight className="w-4 h-4 text-saffron-600 shrink-0" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
