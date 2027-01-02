import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Compass,
  HeartHandshake,
  Link2Off,
  Sparkles,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthModal, type AuthModalMode } from '../components/AuthModal';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { Reveal } from '../components/Reveal';
import { useAuth } from '../context/AuthContext';

interface ChallengeData {
  number: string;
  tag: string;
  title: string;
  description: string[];
  impactsHeading: string;
  impacts: string[];
  approach: string[];
  accentGradient: string;
  borderAccent: string;
  pillClass: string;
  panelBg: string;
  icon: typeof Link2Off;
  illustration: 'addiction' | 'attachment' | 'distraction';
}

const CHALLENGES: ChallengeData[] = [
  {
    number: '01',
    tag: 'Challenge 01 — Addiction',
    title: 'When Pleasure Becomes a Prison.',
    description: [
      "Addiction is one of the growing challenges affecting today's youth. Whether it is substance abuse, harmful habits, excessive digital consumption or other forms of dependency, young people can gradually lose control over their choices.",
    ],
    impactsHeading: 'What begins as temporary pleasure can eventually affect:',
    impacts: [
      'Personal health and well-being.',
      'Relationships with family and friends.',
      'Education and professional growth.',
      'Self-confidence and decision-making.',
      'Society and the people around them.',
    ],
    approach: [
      'Abhyudaya helps young people understand the nature of addictive behavior, develop self-control and discover a more conscious way of living through the wisdom of the Bhagavad Gita and guidance from experienced teachers.',
    ],
    accentGradient: 'from-[#DC4715] to-[#F28A18]',
    borderAccent: 'border-l-[#DC4715]',
    pillClass: 'bg-orange-50 text-[#DC4715] border-orange-200',
    panelBg: 'bg-gradient-to-br from-[#14264B] via-[#1C274F] to-[#462127]',
    icon: Link2Off,
    illustration: 'addiction',
  },
  {
    number: '02',
    tag: 'Challenge 02 — Attachment',
    title: 'When Attachment Takes Control.',
    description: [
      'Human relationships and emotional connections are important. However, unhealthy attachment can become a source of suffering.',
      "Today's youth often struggle with emotional dependency, unrealistic expectations, relationship-related distress and excessive attachment to people, possessions, recognition and outcomes.",
    ],
    impactsHeading: 'Such attachments can affect:',
    impacts: [
      'Emotional stability.',
      'Personal relationships.',
      'Self-worth and confidence.',
      'Ability to accept situations.',
      'Mental peace and clarity.',
    ],
    approach: [
      'Abhyudaya introduces young people to a deeper understanding of attachment, relationships and emotional balance through Bhagavad Gita philosophy.',
      'The objective is not to disconnect people from life but to help them develop healthier relationships and a more balanced perspective.',
    ],
    accentGradient: 'from-[#1D6AE5] to-[#4F46E5]',
    borderAccent: 'border-l-[#1D6AE5]',
    pillClass: 'bg-blue-50 text-royal-600 border-blue-200',
    panelBg: 'bg-gradient-to-br from-[#0D1933] via-[#162B4E] to-[#1D4ED8]',
    icon: HeartHandshake,
    illustration: 'attachment',
  },
  {
    number: '03',
    tag: 'Challenge 03 — Distraction',
    title: 'A Distracted Mind. An Unfulfilled Potential.',
    description: [
      'We live in an age of unlimited information and constant stimulation. Social media, short-form videos, endless notifications and digital entertainment continuously compete for our attention.',
    ],
    impactsHeading: 'As a result, many young people struggle with:',
    impacts: [
      'Short attention spans.',
      'Lack of concentration.',
      'Procrastination.',
      'Difficulty maintaining discipline.',
      'Reduced productivity.',
      'Inability to focus on meaningful goals.',
    ],
    approach: [
      'Abhyudaya helps young people understand the nature of the mind, develop concentration and build self-discipline through practical guidance rooted in Bhagavad Gita wisdom.',
      'The objective is to help them regain control over their attention and use their potential meaningfully.',
    ],
    accentGradient: 'from-[#F7A61C] to-[#F28A18]',
    borderAccent: 'border-l-[#F28A18]',
    pillClass: 'bg-amber-50 text-amber-800 border-amber-200',
    panelBg: 'bg-gradient-to-br from-[#14264B] via-[#262547] to-[#4E2F18]',
    icon: Compass,
    illustration: 'distraction',
  },
];

const APPROACH_PILLARS = [
  {
    title: 'Timeless Wisdom',
    desc: 'Applying the philosophy of the Bhagavad Gita to real-life situations.',
    icon: BookOpen,
    iconBg: 'bg-amber-50 text-[#F28A18]',
  },
  {
    title: 'Experienced Teachers',
    desc: 'Learning from teachers who can guide young people with philosophical understanding and practical insights.',
    icon: Users,
    iconBg: 'bg-blue-50 text-royal-600',
  },
  {
    title: 'Practical Understanding',
    desc: 'Connecting spiritual knowledge with everyday challenges, decisions and experiences.',
    icon: Compass,
    iconBg: 'bg-emerald-50 text-emerald-700',
  },
  {
    title: 'Personal Transformation',
    desc: 'Encouraging self-awareness, discipline, clarity and conscious living.',
    icon: Sparkles,
    iconBg: 'bg-orange-50 text-[#DC4715]',
  },
] as const;

function ChallengeArtwork({ kind }: { kind: ChallengeData['illustration'] }) {
  if (kind === 'addiction') {
    return (
      <svg viewBox="0 0 180 120" className="w-40 h-28 opacity-90" aria-hidden="true">
        <circle cx="64" cy="60" r="32" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" strokeDasharray="5 5" />
        <path
          d="M 42 60 A 32 32 0 1 1 94 74"
          fill="none"
          stroke="#F7A61C"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 94 60 L 146 34"
          fill="none"
          stroke="#FDE68A"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="148" cy="33" r="6" fill="#F28A18" />
        <circle cx="64" cy="60" r="10" fill="rgba(247,166,28,0.22)" />
      </svg>
    );
  }
  if (kind === 'attachment') {
    return (
      <svg viewBox="0 0 180 120" className="w-40 h-28 opacity-90" aria-hidden="true">
        <ellipse cx="76" cy="60" rx="44" ry="26" transform="rotate(-14 76 60)" fill="none" stroke="rgba(147,197,253,0.45)" strokeWidth="2" />
        <ellipse cx="104" cy="60" rx="44" ry="26" transform="rotate(14 104 60)" fill="none" stroke="rgba(253,230,138,0.5)" strokeWidth="2" />
        <circle cx="90" cy="60" r="14" fill="rgba(255,255,255,0.14)" stroke="#93C5FD" strokeWidth="2.5" />
        <circle cx="90" cy="60" r="5" fill="#FDE68A" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 120" className="w-40 h-28 opacity-90" aria-hidden="true">
      <path d="M 18 30 Q 52 16 86 58" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M 18 90 Q 54 104 86 62" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M 18 60 L 84 60" fill="none" stroke="rgba(253,224,132,0.55)" strokeWidth="2.5" />
      <circle cx="90" cy="60" r="18" fill="rgba(242,138,24,0.18)" stroke="#F7A61C" strokeWidth="2.5" />
      <path d="M 108 60 L 158 60" fill="none" stroke="#FDE68A" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 150 52 L 160 60 L 150 68" fill="none" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AboutAbhyudayaPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>('register');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openAuth = (mode: AuthModalMode) => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const handlePrimaryCta = () => {
    if (!user) return openAuth('register');
    if (user.role === 'ADMIN') navigate('/admin');
    else if (user.role === 'SEVA_VOLUNTEER') navigate('/seva');
    else navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-navy-900 overflow-x-clip">
      <Navbar onOpenAuth={openAuth} />

      {/* SECTION 1 — HERO: UNDERSTANDING TODAY'S YOUTH */}
      <section className="relative bg-abhyudaya-hero text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-saffron-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-royal-500/20 blur-3xl"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24 relative z-10 animate-fade-up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About Abhyudaya • Our Story &amp; Purpose</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.1rem] font-black tracking-tight leading-[1.08]">
                Today&apos;s Youth. Real Challenges.{' '}
                <span className="text-abhyudaya-gold">Timeless Solutions.</span>
              </h1>

              <div className="space-y-3.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                <p>
                  Today&apos;s generation has incredible potential, opportunities and aspirations. Yet, behind the screens, achievements and ambitions, many young people are silently struggling with challenges that affect their personal growth, relationships and future.
                </p>
                <p>
                  Addiction, unhealthy attachments and constant distractions are gradually affecting the way young people think, behave and experience life.
                </p>
                <p className="text-amber-100 font-semibold">
                  Abhyudaya exists to understand these challenges and help young people overcome them through the timeless wisdom of the Bhagavad Gita.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('three-challenges')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="min-h-[48px] px-6 py-3 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-abhyudaya-cta shadow-xl shadow-orange-600/25 hover:brightness-105 transition inline-flex items-center justify-center gap-2"
                >
                  <span>Explore the Three Challenges</span>
                  <ArrowDown className="w-4 h-4" />
                </button>
                <Link
                  to="/bhagavad-gita"
                  className="min-h-[48px] px-6 py-3 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-white/10 border border-white/25 hover:bg-white/[0.16] transition inline-flex items-center justify-center gap-2"
                >
                  <span>Explore Bhagavad Gita</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </Link>
              </div>
            </div>

            {/* Blended Youth Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-[720/582] pointer-events-none select-none">
                <div
                  className="w-full h-full"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 86% 84% at 50% 48%, #000000 58%, rgba(0,0,0,0.6) 80%, transparent 100%)',
                    maskImage:
                      'radial-gradient(ellipse 86% 84% at 50% 48%, #000000 58%, rgba(0,0,0,0.6) 80%, transparent 100%)',
                  }}
                >
                  <img
                    src="/hero/youthImage.png"
                    alt="Modern youth discovering purpose, self-control, and clarity through Bhagavad Gita wisdom"
                    width={720}
                    height={582}
                    className="w-full h-full object-contain object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* SECTION 2 — WHAT IS ABHYUDAYA? */}
        <section id="what-is-abhyudaya" className="w-full py-16 sm:py-20 bg-cream-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <Reveal className="lg:col-span-7 space-y-4">
                <p className="abhyudaya-eyebrow">THE MOVEMENT</p>
                <h2 className="abhyudaya-heading">What Is Abhyudaya?</h2>
                <div className="abhyudaya-subtitle space-y-3.5 pt-1">
                  <p>
                    Abhyudaya is an annual youth development initiative organized to address the real-life challenges faced by today&apos;s generation.
                  </p>
                  <p>
                    It is an initiative to help young people understand themselves, develop a stronger mindset, make conscious life decisions and discover a meaningful direction in life.
                  </p>
                  <p>
                    Rather than simply discussing problems or delivering conventional lectures, Abhyudaya aims to provide practical guidance and solutions through the timeless philosophy of the Bhagavad Gita and the wisdom shared by experienced teachers.
                  </p>
                  <p className="font-bold text-[#14264B]">
                    Our objective is to help young people transform their thinking, actions and approach towards life.
                  </p>
                </div>
              </Reveal>

              <Reveal delayMs={80} className="lg:col-span-5">
                <div className="abhyudaya-card p-2.5 sm:p-3">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-navy-950">
                    <img
                      src="/events/05-leaders.webp"
                      alt="Young seekers engaging closely with spiritual mentors and teachers"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3.5 left-4 right-4">
                      <p className="text-xs font-bold text-amber-200">
                        Practical Wisdom • Personal Mentorship • Conscious Living
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SECTION 3 — THE THREE CHALLENGES WE ADDRESS */}
        <section id="three-challenges" className="w-full py-12 sm:py-16 bg-cream-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto space-y-2.5">
                <p className="abhyudaya-eyebrow">THREE CHALLENGES WE ADDRESS</p>
                <h2 className="abhyudaya-heading">Three Challenges. One Generation.</h2>
                <p className="abhyudaya-subtitle">
                  Today&apos;s youth are surrounded by challenges that often go unnoticed until they begin affecting their personal lives, families and society. At Abhyudaya, we focus on addressing three important challenges.
                </p>
              </div>
            </Reveal>

            <div className="space-y-6 sm:space-y-8">
              {CHALLENGES.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.number} delayMs={index * 60}>
                    <article className="abhyudaya-card overflow-hidden">
                      <div className={`h-1.5 w-full bg-gradient-to-r ${item.accentGradient}`} />

                      <div className="grid grid-cols-1 lg:grid-cols-12">
                        {/* Left Visual Identity Panel */}
                        <div
                          className={`lg:col-span-4 ${item.panelBg} text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden`}
                        >
                          <div className="relative z-10 space-y-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-[0.14em] text-amber-200">
                                <Icon className="w-3.5 h-3.5" />
                                {item.tag}
                              </span>
                              <span className="text-2xl font-black text-white/25 tabular-nums">
                                {item.number}
                              </span>
                            </div>

                            <h3 className="text-xl sm:text-2xl font-extrabold leading-snug text-white pt-1">
                              {item.title}
                            </h3>
                          </div>

                          <div className="relative z-10 pt-6 flex justify-center lg:justify-start">
                            <ChallengeArtwork kind={item.illustration} />
                          </div>
                        </div>

                        {/* Right Detailed Content Panel */}
                        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                          <div className="space-y-4">
                            <div className="space-y-2.5 text-sm sm:text-base text-[#5F626B] leading-relaxed">
                              {item.description.map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                              ))}
                            </div>

                            <div className="space-y-2.5 pt-1">
                              <p className="text-xs sm:text-sm font-extrabold text-[#14264B]">
                                {item.impactsHeading}
                              </p>
                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {item.impacts.map((impact) => (
                                  <li
                                    key={impact}
                                    className="flex items-start gap-2 text-xs sm:text-sm text-[#5F626B]"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F28A18] shrink-0"
                                    />
                                    <span>{impact}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Our Approach Callout */}
                          <div
                            className={`rounded-2xl bg-[#FBF6EA] border border-[#14264B]/[0.08] border-l-4 ${item.borderAccent} p-4 sm:p-5 space-y-1.5`}
                          >
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold uppercase tracking-wider ${item.pillClass}`}
                            >
                              Our Approach
                            </span>
                            <div className="space-y-1.5 text-xs sm:text-sm text-[#14264B] leading-relaxed font-medium">
                              {item.approach.map((line, i) => (
                                <p key={i}>{line}</p>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4 — OUR APPROACH: NOT JUST LECTURES, REAL TRANSFORMATION */}
        <section id="our-approach" className="w-full py-12 sm:py-16 bg-cream-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <p className="abhyudaya-eyebrow">OUR APPROACH</p>
                <h2 className="abhyudaya-heading">
                  We Are Not Here Just to Talk About Problems. We Are Here to Help You Overcome Them.
                </h2>
                <p className="abhyudaya-subtitle">
                  Abhyudaya is not about giving another motivational speech or temporarily inspiring someone. It is about helping young people understand the root causes of their struggles and discover a practical path towards transformation.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {APPROACH_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delayMs={idx * 50}>
                    <div className="abhyudaya-card p-6 sm:p-7 h-full flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-2xl ${pillar.iconBg} flex items-center justify-center shrink-0`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-lg font-extrabold text-[#14264B]">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-[#5F626B] leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delayMs={100}>
              <div className="max-w-3xl mx-auto rounded-2xl bg-white border border-[#14264B]/[0.08] shadow-sm px-6 py-5 flex items-center justify-center gap-3 text-center">
                <span className="hidden sm:block w-1.5 h-8 rounded-full bg-[#F28A18] shrink-0" />
                <p className="text-sm sm:text-base font-bold text-[#14264B]">
                  The central idea is simple: Knowledge should not remain limited to understanding. It should transform the way we live.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 5 — THE BIGGER VISION */}
        <section id="bigger-vision" className="w-full py-12 sm:py-16 bg-cream-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="rounded-3xl bg-abhyudaya-navy text-white p-7 sm:p-12 shadow-xl relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-saffron-500/20 blur-3xl"
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
                      THE BIGGER VISION
                    </p>
                    <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                      Building a Generation That Knows Its True Potential.
                    </h2>
                    <div className="space-y-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                      <p>
                        We envision a generation of young individuals who are not controlled by their habits, overwhelmed by their attachments or constantly distracted by external influences.
                      </p>
                      <p>
                        A generation that understands its mind, makes conscious decisions, develops meaningful relationships and lives with clarity and purpose.
                      </p>
                      <p className="text-amber-200 font-semibold">
                        Through Abhyudaya, we aim to bring the timeless wisdom of the Bhagavad Gita closer to the lives of today&apos;s youth.
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-2xl overflow-hidden border border-white/15 shadow-lg aspect-[16/10] bg-navy-950">
                      <img
                        src="/events/01-bhajan.webp"
                        alt="Hundreds of youth united in purposeful celebration at Abhyudaya"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 6 — FINAL CTA */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-16 sm:pb-20 w-full">
          <Reveal>
            <div className="rounded-3xl bg-abhyudaya-ribbon p-7 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-2.5 max-w-2xl text-center lg:text-left">
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                  Your Challenges Don&apos;t Define You. Your Transformation Does.
                </h2>
                <p className="text-sm sm:text-base text-white/95 font-medium">
                  Take the first step towards understanding yourself, overcoming your challenges and discovering a more meaningful direction in life.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handlePrimaryCta}
                  className="min-h-[50px] px-7 py-3.5 rounded-2xl bg-navy-900 hover:bg-navy-950 text-white font-extrabold text-sm sm:text-base shadow-xl transition inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>{user ? 'Open My Dashboard' : 'Register Free'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  to="/bhagavad-gita"
                  className="min-h-[50px] px-6 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-extrabold text-sm sm:text-base backdrop-blur-sm transition inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Explore Bhagavad Gita</span>
                  <BookOpen className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer onOpenAuth={openAuth} />
      <AuthModal
        open={authOpen}
        initialMode={authMode}
        onClose={() => setAuthOpen(false)}
      />
    </div>
  );
}
