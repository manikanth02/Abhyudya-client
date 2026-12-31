import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Compass,
  Heart,
  Layers,
  Sparkles,
} from 'lucide-react';
import { AuthModal, type AuthModalMode } from '../components/AuthModal';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { CourseCard } from '../components/matchless-gifts/CourseCard';
import { ParticipantShell } from '../components/participant/ParticipantShell';
import { useAuth } from '../context/AuthContext';
import { getPublishedCourses } from '../data/matchlessGifts';

const WHY_PILLARS = [
  {
    icon: BookOpen,
    title: 'Timeless Wisdom',
    desc: 'Rooted in the teachings of the Bhagavad-gita and His Divine Grace A.C. Bhaktivedanta Swami Srila Prabhupada.',
    tone: 'bg-amber-100 text-amber-800',
  },
  {
    icon: Compass,
    title: 'Practical Life Questions',
    desc: 'Addressing stress, attachment, focus, habits, identity, and relationships without dry jargon.',
    tone: 'bg-orange-100 text-saffron-600',
  },
  {
    icon: Layers,
    title: 'Curated Teachings',
    desc: 'Structured topic by topic with verified Vedabase lecture links rather than overwhelming playlists.',
    tone: 'bg-blue-100 text-royal-600',
  },
  {
    icon: Heart,
    title: 'Self-Understanding',
    desc: 'Learn how your mind, desires, and intelligence actually operate beneath everyday pressure.',
    tone: 'bg-rose-100 text-rose-700',
  },
  {
    icon: Sparkles,
    title: 'Meaningful Transformation',
    desc: 'Simple contemplation prompts that turn timeless philosophy into grounded daily practice.',
    tone: 'bg-emerald-100 text-emerald-700',
  },
];

export function MatchlessGiftsPage() {
  const { user, pass } = useAuth();
  const isParticipantLoggedIn = Boolean(user && user.role === 'DEVOTEE' && pass);
  const courses = getPublishedCourses();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>('register');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openAuth = (mode: AuthModalMode) => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const scrollToCourses = () => {
    document.getElementById('matchless-courses')?.scrollIntoView({ behavior: 'smooth' });
  };

  const pageBody = (
    <div className={isParticipantLoggedIn ? 'space-y-12 animate-fade-up' : ''}>
      {/* SECTION A – HERO */}
      <section
        className={`bg-abhyudaya-hero text-white relative overflow-hidden ${
          isParticipantLoggedIn ? 'rounded-3xl shadow-xl' : ''
        }`}
      >
        <div
          className={`max-w-5xl mx-auto px-4 sm:px-6 ${
            isParticipantLoggedIn ? 'py-12 sm:py-16' : 'py-16 sm:py-24'
          } text-center space-y-6 relative z-10 animate-fade-up`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Matchless Gifts • Curated Spiritual Wisdom</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] max-w-3xl mx-auto">
            The Answers You Seek May Be{' '}
            <span className="text-abhyudaya-gradient">Timeless.</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Explore life&apos;s most important questions through the timeless wisdom and teachings of Srila Prabhupada.
          </p>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-200/90">
            Today&apos;s Challenges • Timeless Wisdom • Meaningful Transformation
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={scrollToCourses}
              className="min-h-[48px] px-7 py-3 rounded-2xl bg-abhyudaya-cta text-white font-extrabold text-sm inline-flex items-center gap-2 shadow-xl shadow-orange-500/25 hover:opacity-95 transition"
            >
              <span>Explore All Courses</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* SECTION B – WHY MATCHLESS GIFTS? */}
        <section
          className={
            isParticipantLoggedIn
              ? 'pb-12 space-y-8'
              : 'max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10'
          }
        >
          <div className="rounded-3xl bg-parchment border border-amber-200/80 p-6 sm:p-10 shadow-sm space-y-4 text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-saffron-600">
              Why Matchless Gifts?
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-navy-900 max-w-2xl mx-auto leading-snug">
              Timeless Wisdom for the Challenges of Modern Life
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We often search everywhere for answers to life&apos;s challenges. Yet some of the most meaningful wisdom comes from timeless teachings that help us understand who we are, how our minds work and what truly matters.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {WHY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-2.5"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.tone}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-extrabold text-navy-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION C – EXPLORE COURSES */}
        <section
          id="matchless-courses"
          className={
            isParticipantLoggedIn
              ? 'pb-12 space-y-8'
              : 'max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20 space-y-8'
          }
        >
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-saffron-600">
              Curated Learning Tracks
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Explore the Courses
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Choose a challenge you are navigating today and explore clear spiritual principles, verified Vedabase sources, and personal reflection prompts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>

        {/* SECTION D – CLOSING MESSAGE */}
        <section
          className={
            isParticipantLoggedIn ? 'pb-4' : 'max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20'
          }
        >
          <div className="rounded-3xl bg-abhyudaya-navy text-white p-8 sm:p-12 text-center space-y-4 shadow-xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold">
              Wisdom That Transforms the Way You Live.
            </h2>
            <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto leading-relaxed">
              Take a step towards understanding yourself, managing your mind and discovering a more meaningful way of living.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToCourses}
                className="min-h-[46px] px-6 py-3 rounded-2xl bg-abhyudaya-cta text-white font-extrabold text-sm inline-flex items-center gap-2 shadow-lg hover:opacity-95 transition"
              >
                <span>Start Exploring</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );

  if (isParticipantLoggedIn) {
    return <ParticipantShell>{pageBody}</ParticipantShell>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-navy-900 overflow-x-hidden">
      <Navbar onOpenAuth={openAuth} />
      {pageBody}
      <Footer onOpenAuth={openAuth} />
      <AuthModal open={authOpen} initialMode={authMode} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
