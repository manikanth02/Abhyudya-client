import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Heart,
  Leaf,
  MapPin,
  Music,
  QrCode,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthModal, type AuthModalMode } from '../components/AuthModal';
import { Footer } from '../components/Footer';
import { NashaMuktiSection } from '../components/NashaMuktiSection';
import { Navbar } from '../components/Navbar';
import { Reveal } from '../components/Reveal';
import { GitaWisdomCard } from '../components/sankalp/GitaWisdomCard';
import { SankalpCard } from '../components/sankalp/SankalpCard';
import { useAuth } from '../context/AuthContext';
import { HOME_GITA_WISDOM, SANKALPS } from '../data/sankalps';
import { captureInviteFromUrl } from '../lib/invite';

export function HomePage({ defaultOpenRegister = false }: { defaultOpenRegister?: boolean } = {}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [authOpen, setAuthOpen] = useState(defaultOpenRegister);
  const [authMode, setAuthMode] = useState<AuthModalMode>('register');
  const [inviteCode, setInviteCode] = useState<string | null>(() => captureInviteFromUrl());

  useEffect(() => {
    const code = captureInviteFromUrl();
    if (code) setInviteCode(code);
  }, [location.search]);

  useEffect(() => {
    if (defaultOpenRegister && !user) {
      setAuthMode('register');
      setAuthOpen(true);
    }
  }, [defaultOpenRegister, user]);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
    return () => clearTimeout(timer);
  }, [location.hash]);

  const openModal = (mode: AuthModalMode) => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const goToWorkspace = () => {
    if (!user) return openModal('login');
    if (user.role === 'ADMIN') navigate('/admin');
    else if (user.role === 'SEVA_VOLUNTEER') navigate('/seva');
    else navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-navy-900 overflow-x-hidden">
      {/* Navigation */}
      <Navbar onOpenAuth={openModal} />

      {/* SECTION 1 — HERO: THE FIRST IMPRESSION */}
      <section className="bg-abhyudaya-hero text-white relative overflow-hidden">
        {/* Ambient Sunlight Glow & Curved Horizon Arc transitioning into Section 2 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-24 h-72 bg-[radial-gradient(ellipse_at_bottom,rgba(247,166,28,0.28)_0%,rgba(241,90,36,0.14)_42%,transparent_72%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-12 sm:h-16 lg:h-20"
        >
          <defs>
            <linearGradient id="heroHorizonLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(29,106,229,0)" />
              <stop offset="28%" stopColor="rgba(247,166,28,0.55)" />
              <stop offset="50%" stopColor="rgba(252,211,77,0.92)" />
              <stop offset="72%" stopColor="rgba(241,90,36,0.55)" />
              <stop offset="100%" stopColor="rgba(29,106,229,0)" />
            </linearGradient>
          </defs>
          <path
            d="M0,96 Q720,6 1440,96"
            fill="none"
            stroke="url(#heroHorizonLine)"
            strokeWidth="2.2"
          />
          <path
            d="M0,102 Q720,16 1440,102 L1440,110 L0,110 Z"
            fill="#091124"
          />
        </svg>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 relative z-10 animate-fade-up">
          <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-7">
            {/* Custom Rising Dawn Mark + Presenter Identity */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
                <svg
                  viewBox="0 0 28 28"
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="dawnMarkGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F15A24" />
                      <stop offset="100%" stopColor="#FCD34D" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 21h20M7.5 17a6.5 6.5 0 0 1 13 0M14 4v4M6.5 8.5l2.8 2.8M21.5 8.5l-2.8 2.8"
                    fill="none"
                    stroke="url(#dawnMarkGrad)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-[11px] sm:text-xs font-extrabold tracking-wider uppercase text-amber-200">
                  ISKCON Navi Mumbai • IIYC
                </span>
                <span className="text-white/30">|</span>
                <span className="text-[11px] sm:text-xs font-extrabold tracking-wider uppercase text-white">
                  Nasha Mukti Movement
                </span>
              </div>

              {inviteCode && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-amber-300/40 text-amber-200 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  Invite: {inviteCode}
                </span>
              )}
            </div>

            {/* Main Approved Headline & Concise Impact Copy */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-black leading-[1.08] tracking-tight uppercase">
                <span className="block text-white">Break Free From the Habits</span>
                <span className="block text-abhyudaya-gradient mt-1">
                  Quietly Controlling You.
                </span>
              </h1>

              <p className="text-base sm:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed font-medium">
                Your life is meant for more than the habits holding you back.
              </p>
            </div>

            {/* Compact Transformation Shift Strip */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <span className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-slate-200 backdrop-blur-sm">
                Distraction <span className="text-amber-300 mx-1">→</span> Discipline
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-slate-200 backdrop-blur-sm">
                Escape <span className="text-amber-300 mx-1">→</span> Purpose
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-saffron-500/20 border border-saffron-400/50 text-xs font-extrabold text-amber-200 shadow-sm backdrop-blur-sm">
                Nasha <span className="text-white mx-1">→</span> Mukti
              </span>
            </div>

            {/* Consistent 2-Action CTA Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1 max-w-md sm:max-w-none mx-auto">
              <button
                type="button"
                onClick={() => openModal('register')}
                className="w-full sm:w-auto min-h-[52px] px-6 sm:px-7 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-abhyudaya-cta shadow-xl shadow-orange-600/30 hover:scale-[1.01] active:scale-[0.99] transition inline-flex items-center justify-center gap-2.5"
              >
                <span>Register Now – Free Pass</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => (user ? goToWorkspace() : openModal('login'))}
                className="w-full sm:w-auto min-h-[52px] px-6 sm:px-7 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-white/10 border border-white/25 hover:bg-white/[0.16] active:scale-[0.99] transition inline-flex items-center justify-center gap-2.5 backdrop-blur-sm"
              >
                <QrCode className="w-4 h-4 text-amber-300 shrink-0" />
                <span>{user ? 'Open My Dashboard' : 'Already Registered? Login'}</span>
              </button>
            </div>

            {/* Compact Event Date, Venue & Free Entry Strip */}
            <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm text-[11px] sm:text-xs font-semibold text-slate-100">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                Sat, 6 Feb 2027 • 3:00 PM Onwards
              </span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-saffron-400 shrink-0" />
                CIDCO Ground, Kharghar, Navi Mumbai
              </span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="font-extrabold text-emerald-300 uppercase tracking-wider">
                Free Entry
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — DEDICATED NASHA MUKTI MOVEMENT */}
      <NashaMuktiSection
        isLoggedIn={Boolean(user)}
        onJoinMovement={() => (user ? goToWorkspace() : openModal('register'))}
      />

      {/* SECTION 3 — TIMELESS WISDOM FOR MODERN YOUTH */}
      <section
        id="about-abhyudaya"
        className="w-full pt-12 pb-12 sm:pt-16 sm:pb-14"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-saffron-600">
                Bhagavad-gita 6.5 • Self-Mastery
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
                Timeless Wisdom for Modern Youth
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Transformation begins with the relationship you build with your own mind—accessible, practical wisdom for every young person seeking clarity.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <GitaWisdomCard
              eyebrow="Bhagavad Gita Wisdom"
              reference={HOME_GITA_WISDOM.reference}
              sanskritText={HOME_GITA_WISDOM.sanskritText}
              transliteration={HOME_GITA_WISDOM.transliteration}
              translation={HOME_GITA_WISDOM.translation}
              verseExplanation={HOME_GITA_WISDOM.verseExplanation}
              connectionLabel="Self-Mastery & Nasha Mukti"
              connectionText={HOME_GITA_WISDOM.connectionToSankalp}
            />
          </Reveal>
        </div>
      </section>

      {/* SECTION 4 — NINE SANKALPS (Everyday Supporting Commitments) */}
      <section
        id="nine-sankalps"
        className="w-full pt-10 pb-16 sm:pt-14 sm:pb-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal-600">
                Everyday Action • Nine Sankalps
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
                Nine Sankalps. Practical Steps for Daily Life.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Alongside our central Nasha Mukti mission, adopt one practical daily commitment to build discipline, compassion, and care for society.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {SANKALPS.map((sankalp, idx) => (
              <Reveal key={sankalp.id} delayMs={Math.min(idx * 40, 200)}>
                <SankalpCard sankalp={sankalp} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — WHY YOU SHOULDN'T MISS ABHYUDAYA (Editorial Bento Layout) */}
      <section
        id="event-info"
        className="w-full pb-16 sm:pb-20 pt-4"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-saffron-600">
                One Evening Together
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
                Why You Shouldn&apos;t Miss Abhyudaya
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Experience what happens when thousands of young minds gather for clarity, joy, and purpose under one open sky.
              </p>
            </div>
          </Reveal>

          {/* Asymmetric Editorial Bento */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
            {/* 1. Inspiring Talks (Hero Bento Tile) */}
            <Reveal className="md:col-span-7">
              <div className="h-full rounded-3xl bg-abhyudaya-navy text-white p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[220px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-saffron-500/20 blur-2xl"
                />
                <div className="flex items-center justify-between gap-3 relative z-10">
                  <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-300">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
                    Clarity &amp; Courage
                  </span>
                </div>
                <div className="pt-6 space-y-2 relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold">Inspiring Talks</h3>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
                    Thought-provoking sessions speaking honestly to modern pressure, mind mastery, breaking free from habits, and living with real direction.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 2. Devotional Kirtan */}
            <Reveal delayMs={60} className="md:col-span-5">
              <div className="h-full rounded-3xl bg-gradient-to-br from-[#F7A61C] via-[#F15A24] to-[#DC4715] text-white p-6 sm:p-8 shadow-xl flex flex-col justify-between min-h-[220px]">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center text-white">
                    <Music className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/90">
                    A Higher Taste
                  </span>
                </div>
                <div className="pt-6 space-y-2">
                  <h3 className="text-xl sm:text-2xl font-extrabold">Devotional Kirtan</h3>
                  <p className="text-sm text-white/95 leading-relaxed">
                    Soul-stirring live mantra music where thousands of voices unite in authentic joy—no artificial escapes required.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 3. Youth Community */}
            <Reveal delayMs={80} className="md:col-span-4">
              <div className="h-full rounded-3xl bg-white border border-slate-200 p-6 shadow-sm space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-blue-50 text-royal-600 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-navy-900">Youth Community</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Connect with driven college students and young professionals building healthier, addiction-free lives across Navi Mumbai.
                </p>
              </div>
            </Reveal>

            {/* 4. Prasadam & Culture */}
            <Reveal delayMs={120} className="md:col-span-4">
              <div className="h-full rounded-3xl bg-parchment border border-amber-200/80 p-6 shadow-sm space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Leaf className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-navy-900">Prasadam &amp; Culture</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Experience sanctified festive prasadam and warm Indian hospitality shared generously with every guest.
                </p>
              </div>
            </Reveal>

            {/* 5. Cultural Performances */}
            <Reveal delayMs={160} className="md:col-span-4">
              <div className="h-full rounded-3xl bg-white border border-slate-200 p-6 shadow-sm space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-navy-900">Cultural Performances</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Expressive theatre, music, and creative storytelling bringing timeless Bhagavad-gita truths alive on stage.
                </p>
              </div>
            </Reveal>

            {/* 6. Spiritual Experience (Full-Width Anchor) */}
            <Reveal delayMs={180} className="md:col-span-12">
              <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-extrabold text-navy-900">
                      Spiritual Experience &amp; Personal Sankalp
                    </h3>
                    <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
                      Carry the evening forward—leave with practical Bhagavad-gita clarity, a supportive movement behind you, and a personal commitment that lasts beyond one night.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 6 — EVENT INFORMATION AND CLOSING CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 w-full space-y-6">
        {/* Clear Event Information Strip */}
        <Reveal>
          <div className="rounded-3xl bg-white border border-amber-200/90 p-5 sm:p-7 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center text-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-saffron-600 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Date
                </div>
                <div className="font-extrabold text-navy-900">Saturday, 6 February 2027</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Time
                </div>
                <div className="font-extrabold text-navy-900">3:00 PM Onwards</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-royal-600 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Venue
                </div>
                <div className="font-extrabold text-navy-900">CIDCO Ground, Kharghar, Navi Mumbai</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <Ticket className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Admission
                </div>
                <div className="font-extrabold text-emerald-700">Free Entry • QR Pass</div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Closing Movement CTA */}
        <Reveal delayMs={80}>
          <div className="rounded-3xl bg-abhyudaya-ribbon p-7 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight uppercase leading-tight">
                Be the Change. Be Part of Abhyudaya.
              </h2>
              <p className="text-sm sm:text-base text-white/95 font-medium">
                One decision. One purpose. One generation moving towards a better future.
              </p>
              <p className="text-xs text-white/85 pt-0.5">
                Includes free entry pass and membership in the Nasha Mukti Youth Movement.
              </p>
            </div>
            <button
              type="button"
              onClick={() => (user ? goToWorkspace() : openModal('register'))}
              className="min-h-[52px] w-full sm:w-auto px-8 py-4 rounded-2xl bg-navy-900 hover:bg-navy-950 text-white font-extrabold text-sm sm:text-base shadow-xl transition inline-flex items-center justify-center gap-2 shrink-0"
            >
              <span>{user ? 'Open My Dashboard' : 'Register Now — Free Pass'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </Reveal>
      </section>

      {/* SECTION 7 — REDESIGNED FOOTER */}
      <Footer onOpenAuth={openModal} />

      <AuthModal
        open={authOpen}
        initialMode={authMode}
        onClose={() => setAuthOpen(false)}
      />
    </div>
  );
}
