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
import prabhupadaHeroPortrait from '../assets/srila-prabhupada.jpg';
import prabhupadaHeroPortraitSm from '../assets/srila-prabhupada-640.jpg';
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

      {/* SECTION 1 — HERO: INTRODUCING ABHYUDAYA */}
      <section className="text-white relative z-20 lg:min-h-[550px] xl:min-h-[610px] flex items-center">
        {/* Curved-Bottom Clipped Hero Backdrop + Full Seated Srila Prabhupada Portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-abhyudaya-hero overflow-hidden"
          style={{ clipPath: 'url(#heroHorizonClip)' }}
        >
          {/* Desktop Full Seated Portrait Frame — Soft Organic Feathering With Zero Rectangular Edges */}
          <div className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1600px]">
            <div
              className="absolute bottom-[1.5%] xl:bottom-[2%] right-0 h-[96%] xl:h-[97%] max-w-[58%] aspect-[7/6]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.06) 8%, rgba(0,0,0,0.38) 20%, rgba(0,0,0,0.82) 33%, #000000 46%, #000000 80%, rgba(0,0,0,0.62) 91%, rgba(0,0,0,0.18) 97%, transparent 100%)',
                maskImage:
                  'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.06) 8%, rgba(0,0,0,0.38) 20%, rgba(0,0,0,0.82) 33%, #000000 46%, #000000 80%, rgba(0,0,0,0.62) 91%, rgba(0,0,0,0.18) 97%, transparent 100%)',
              }}
            >
              <div
                className="w-full h-full relative"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 54% 48% at 52% 50%, #000000 58%, rgba(0,0,0,0.88) 76%, rgba(0,0,0,0.52) 89%, rgba(0,0,0,0.16) 96%, transparent 100%)',
                  maskImage:
                    'radial-gradient(ellipse 54% 48% at 52% 50%, #000000 58%, rgba(0,0,0,0.88) 76%, rgba(0,0,0,0.52) 89%, rgba(0,0,0,0.16) 96%, transparent 100%)',
                }}
              >
                <img
                  src={prabhupadaHeroPortrait}
                  alt=""
                  width={1200}
                  height={1030}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-contain object-bottom select-none"
                />
                {/* Atmospheric Twilight Navy & Warm Golden Edge Tint Merging Portrait With Hero Sky */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 56% 52% at 52% 50%, transparent 48%, rgba(247, 166, 28, 0.14) 68%, rgba(14, 32, 82, 0.72) 86%, #0B1B46 100%)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Gentle Warm Golden Atmospheric Mist Rising Behind the Horizon Crest */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%]"
            style={{
              background:
                'radial-gradient(ellipse 54% 68% at 56% 96%, rgba(253, 214, 110, 0.28) 0%, rgba(247, 166, 28, 0.16) 32%, rgba(241, 90, 36, 0.05) 56%, transparent 78%)',
            }}
          />
        </div>

        {/* Silky, Eye-Gentle Golden Sunrise Flare Resting Smoothly on the Curved Horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] z-30 flex items-end justify-center"
        >
          <div
            className="relative w-full h-full"
            style={{
              background:
                'radial-gradient(ellipse 34% 48% at 54% 83%, rgba(253, 214, 102, 0.26) 0%, rgba(247, 166, 28, 0.12) 42%, transparent 74%)',
            }}
          >
            {/* Outer Soft Amber Sunrise Halo */}
            <div
              className="absolute left-[54%] bottom-[13%] -translate-x-1/2 w-[260px] sm:w-[340px] h-[56px] sm:h-[68px] rounded-full blur-xl"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(253, 224, 132, 0.44) 0%, rgba(247, 166, 28, 0.18) 48%, transparent 78%)',
              }}
            />
            {/* Delicate Warm Ivory-Gold Pinpoint Sun Glint Along Curve */}
            <div
              className="absolute left-[54%] bottom-[16%] -translate-x-1/2 w-[78px] sm:w-[104px] h-[14px] sm:h-[18px] rounded-full blur-[5px]"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255, 249, 222, 0.84) 0%, rgba(253, 214, 91, 0.36) 52%, transparent 82%)',
              }}
            />
          </div>
        </div>

        {/* Crisp Curved Champagne-Gold Horizon Line Overlay (Exact Coordinate Match with clipPath) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full z-30"
        >
          <defs>
            <clipPath id="heroHorizonClip" clipPathUnits="objectBoundingBox">
              <path d="M 0,0 L 1,0 L 1,0.992 Q 0.5,0.885 0,0.995 Z" />
            </clipPath>
            <linearGradient id="heroHorizonOuterGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(59,130,246,0)" />
              <stop offset="20%" stopColor="rgba(247,166,28,0.14)" />
              <stop offset="54%" stopColor="rgba(253,224,132,0.42)" />
              <stop offset="82%" stopColor="rgba(247,166,28,0.16)" />
              <stop offset="100%" stopColor="rgba(241,90,36,0)" />
            </linearGradient>
            <linearGradient id="heroHorizonLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(96,165,250,0.1)" />
              <stop offset="22%" stopColor="rgba(247,166,28,0.5)" />
              <stop offset="54%" stopColor="rgba(255,248,214,0.94)" />
              <stop offset="82%" stopColor="rgba(247,166,28,0.54)" />
              <stop offset="100%" stopColor="rgba(241,90,36,0.12)" />
            </linearGradient>
          </defs>
          <path
            d="M0,995 Q500,885 1000,992"
            fill="none"
            stroke="url(#heroHorizonOuterGlow)"
            strokeWidth="5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0,995 Q500,885 1000,992"
            fill="none"
            stroke="url(#heroHorizonLine)"
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-20 sm:pt-8 sm:pb-24 lg:py-16 xl:py-20 relative z-40 animate-fade-up">
          {/* Mobile & Tablet Blended Portrait (Shows Complete Seated Posture & Flowers) */}
          <div className="lg:hidden mb-4 relative">
            <div
              className="relative w-full max-w-[380px] sm:max-w-[460px] mx-auto aspect-[7/6] overflow-hidden"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 54% 48% at 50% 50%, #000000 58%, rgba(0,0,0,0.88) 76%, rgba(0,0,0,0.5) 89%, rgba(0,0,0,0.15) 96%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 54% 48% at 50% 50%, #000000 58%, rgba(0,0,0,0.88) 76%, rgba(0,0,0,0.5) 89%, rgba(0,0,0,0.15) 96%, transparent 100%)',
              }}
            >
              <img
                src={prabhupadaHeroPortraitSm}
                srcSet={`${prabhupadaHeroPortraitSm} 640w, ${prabhupadaHeroPortrait} 1200w`}
                sizes="(max-width: 640px) 380px, 460px"
                alt="His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada"
                width={1200}
                height={1030}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-contain object-center select-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 56% 52% at 50% 50%, transparent 50%, rgba(247, 166, 28, 0.12) 70%, rgba(14, 32, 82, 0.72) 87%, #0B1B46 100%)',
                }}
              />
            </div>
          </div>

          {/* Left Editorial Content */}
          <div className="lg:max-w-[50%] space-y-3.5 sm:space-y-4 text-center lg:text-left">
            {/* Small Identity Label */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-amber-200/95">
                <span className="hidden sm:inline-block w-7 h-px bg-gradient-to-r from-transparent to-amber-300/80" />
                <svg
                  viewBox="0 0 24 16"
                  className="w-5 h-3.5 text-amber-300 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M12 1.5C10.5 5 10.5 9 12 13C13.5 9 13.5 5 12 1.5ZM12 13C9 10.5 5.5 8.5 2.5 9C5 12 8.5 13.5 12 13ZM12 13C15 10.5 18.5 8.5 21.5 9C19 12 15.5 13.5 12 13Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>AN INITIATIVE OF ISKCON</span>
                <span className="hidden sm:inline-block w-7 h-px bg-gradient-to-l from-transparent to-amber-300/80" />
              </div>

              {inviteCode && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-amber-300/40 text-amber-200 text-[11px] font-bold">
                  <CheckCircle2 className="w-3 h-3 text-amber-400" />
                  Invite: {inviteCode}
                </span>
              )}
            </div>

            {/* Main Heading + Supporting Line */}
            <div className="space-y-2">
              <h1 className="text-[2rem] sm:text-5xl lg:text-[3.35rem] font-black leading-[1.03] tracking-tight uppercase drop-shadow-sm">
                <span className="block text-white">WE ARE</span>
                <span className="block text-abhyudaya-gold mt-0.5">ABHYUDAYA.</span>
              </h1>

              <p className="font-editorial italic text-xl sm:text-2xl lg:text-[1.65rem] font-semibold text-amber-200 leading-snug">
                Inspired by the vision of Srila Prabhupada.
              </p>
            </div>

            {/* Concise Purpose Description */}
            <p className="text-sm sm:text-base text-slate-100 max-w-md mx-auto lg:mx-0 leading-relaxed lg:border-l-2 lg:border-saffron-400/90 lg:pl-4">
              An annual youth initiative to help young people overcome harmful habits, discover their potential and live with purpose.
            </p>

            {/* Painted Golden Identity Ribbon */}
            <div className="pt-0.5">
              <div
                className="inline-block max-w-full px-6 py-1.5 text-navy-950 font-editorial italic font-bold text-sm sm:text-base lg:text-[1.05rem]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(253,230,138,0.12) 0%, rgba(253,224,132,0.95) 8%, rgba(247,180,62,0.92) 86%, rgba(247,166,28,0.15) 100%)',
                  WebkitMaskImage:
                    'linear-gradient(90deg, transparent 0%, #000 5%, #000 94%, transparent 100%)',
                  maskImage:
                    'linear-gradient(90deg, transparent 0%, #000 5%, #000 94%, transparent 100%)',
                }}
              >
                For the Youth. By the Youth. For a Better Future.
              </div>
            </div>

            {/* Standardized 2-Action CTA Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1 max-w-sm sm:max-w-none mx-auto lg:mx-0">
              <button
                type="button"
                onClick={() => openModal('register')}
                className="w-full sm:w-auto min-h-[48px] sm:min-h-[50px] px-6 sm:px-7 py-2.5 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-abhyudaya-cta shadow-xl shadow-orange-600/30 hover:brightness-105 active:scale-[0.99] transition inline-flex items-center justify-center gap-2.5"
              >
                <span>Register Free</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() =>
                  document.getElementById('nasha-mukti')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="w-full sm:w-auto min-h-[48px] sm:min-h-[50px] px-6 sm:px-7 py-2.5 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-white/10 border border-white/25 hover:bg-white/[0.16] active:scale-[0.99] transition inline-flex items-center justify-center gap-2.5 backdrop-blur-sm"
              >
                <span>Discover Abhyudaya</span>
                <ArrowRight className="w-4 h-4 text-amber-300 shrink-0" />
              </button>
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
