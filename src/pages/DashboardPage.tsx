import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  MapPin,
  QrCode,
  RefreshCw,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SANKALPS, getSankalpBySlug } from '../data/sankalps';
import { ParticipantShell } from '../components/participant/ParticipantShell';
import { DailyWisdomCard } from '../components/participant/DailyWisdomCard';
import { MyImpactCard } from '../components/participant/MyImpactCard';
import { SankalpIcon } from '../components/sankalp/SankalpIcon';

export function DashboardPage() {
  const navigate = useNavigate();
  const { user, pass, loading } = useAuth();
  const [changeDialogOpen, setChangeDialogOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/');
    } else if (!loading && user && user.role === 'ADMIN') {
      navigate('/admin');
    } else if (!loading && user && user.role === 'SEVA_VOLUNTEER') {
      navigate('/seva');
    }
  }, [loading, user, navigate]);

  if (loading || !user || !pass) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 font-bold text-navy-900">
        Loading your Abhyudaya space...
      </div>
    );
  }

  const activeSankalp = pass.selectedSankalpId
    ? getSankalpBySlug(pass.selectedSankalpId)
    : undefined;

  const formattedCommitDate = pass.sankalpSelectedAt
    ? new Date(pass.sankalpSelectedAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;

  // CASE A: First-time login — No Sankalp selected yet
  if (!activeSankalp) {
    return (
      <ParticipantShell>
        <div className="space-y-6 animate-fade-up">
          {/* Welcome Hero Card */}
          <section className="rounded-3xl bg-abhyudaya-hero text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="max-w-2xl space-y-4 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                Hare Krishna, {user.fullName.split(' ')[0]}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Welcome to Abhyudaya!
              </h1>
              <p className="text-base sm:text-lg text-amber-100 font-semibold">
                Every great transformation begins with one meaningful decision.
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                Abhyudaya is more than a one-evening festival—it is your personal journey of positive action inspired by the Bhagavad Gita. Explore the Nine Sankalps and choose one commitment to begin today.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to="/sankalps"
                  className="px-6 py-4 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-abhyudaya-cta shadow-lg shadow-orange-600/30 hover:opacity-95 transition inline-flex items-center justify-center gap-2"
                >
                  <Compass className="w-5 h-5" />
                  Explore Nine Sankalps
                </Link>
                <Link
                  to="/pass"
                  className="px-6 py-4 rounded-2xl font-bold text-sm sm:text-base text-white bg-white/10 border border-white/25 hover:bg-white/15 transition inline-flex items-center justify-center gap-2"
                >
                  <QrCode className="w-5 h-5 text-amber-300" />
                  View My Event Pass
                </Link>
              </div>
            </div>
          </section>

          {/* Nasha Mukti Movement Membership */}
          <section className="rounded-2xl bg-gradient-to-r from-[#0D1933] to-[#162B4E] text-white p-4 sm:p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                Nasha Mukti Movement Member
              </div>
              <p className="text-xs sm:text-sm text-slate-200">
                {pass.nashaMuktiPledgeAccepted
                  ? 'You have affirmed the personal Nasha Mukti Sankalp.'
                  : 'Included with your Abhyudaya registration. Explore the wisdom or affirm the personal pledge anytime.'}
              </p>
            </div>
            <Link
              to="/sankalps/nasha-mukti"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-extrabold text-white inline-flex items-center justify-center gap-1.5 shrink-0 transition"
            >
              <span>{pass.nashaMuktiPledgeAccepted ? 'View Movement ✓' : 'Explore & Affirm →'}</span>
            </Link>
          </section>

          {/* Compact Event Pass Preview */}
          <section className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                Registration Confirmed • {pass.registrationId}
              </div>
              <div className="font-extrabold text-base text-navy-900">
                Your Abhyudaya Event Pass is Ready
              </div>
              <div className="text-xs text-slate-500">
                Sat, 6 Feb 2027 • 3:00 PM Onwards • CIDCO Ground, Kharghar
              </div>
            </div>
            <Link
              to="/pass"
              className="px-5 py-3 rounded-xl bg-navy-900 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shrink-0"
            >
              <Ticket className="w-4 h-4 text-amber-300" />
              View QR Pass
            </Link>
          </section>

          {/* My Impact — Personal Invitation & Referral Link */}
          <MyImpactCard />

          {/* Today's Wisdom */}
          <DailyWisdomCard />
        </div>
      </ParticipantShell>
    );
  }

  // CASE B: Returning user — Sankalp already selected
  return (
    <ParticipantShell>
      <div className="space-y-6 animate-fade-up">
        {/* Section A — Welcome Header */}
        <section className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900">
            Welcome back, {user.fullName.split(' ')[0]}!
          </h1>
          <p className="text-sm text-slate-600 font-medium">
            Your journey towards a better tomorrow continues.
          </p>
        </section>

        {/* Section B — My Sankalp (Most Prominent Card) */}
        <section
          className="rounded-3xl text-white p-6 sm:p-8 shadow-xl relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${activeSankalp.accentFrom}, ${activeSankalp.accentTo})`,
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-[11px] font-extrabold uppercase tracking-widest">
                My Sankalp
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight pt-1">
                {activeSankalp.number} – {activeSankalp.englishTitle.toUpperCase()}
              </h2>
              <p className="font-devanagari text-sm sm:text-base font-semibold text-white/90">
                {activeSankalp.hindiTitle}
              </p>
            </div>
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
              <SankalpIcon iconKey={activeSankalp.icon} className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
            </div>
          </div>

          <p className="text-sm sm:text-base text-white/95 mt-4 leading-relaxed max-w-2xl">
            &ldquo;{activeSankalp.heroMessage}&rdquo;
          </p>

          <div className="mt-4 rounded-2xl bg-navy-950/25 border border-white/20 p-4 text-xs sm:text-sm space-y-1">
            <div className="font-extrabold uppercase tracking-wider text-amber-200 text-[11px]">
              My Commitment
            </div>
            <div className="font-semibold text-white">{activeSankalp.commitment}</div>
            {formattedCommitDate && (
              <div className="text-[11px] text-white/80 pt-1">
                Committed on {formattedCommitDate}
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 mt-5">
            <Link
              to={`/sankalps/${activeSankalp.slug}`}
              className="px-5 py-3.5 rounded-xl bg-white text-navy-900 font-extrabold text-xs sm:text-sm shadow hover:bg-amber-50 transition inline-flex items-center justify-center gap-2"
            >
              Explore My Sankalp
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setChangeDialogOpen(true)}
              className="px-5 py-3.5 rounded-xl bg-white/15 border border-white/30 text-white font-bold text-xs sm:text-sm hover:bg-white/25 transition inline-flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Change My Sankalp
            </button>
          </div>
        </section>

        {/* Section C — My Sankalp Journey (Authentic Action Steps, Zero Fake Progress) */}
        <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-saffron-600">
                Active Commitment
              </p>
              <h2 className="text-xl font-extrabold text-navy-900">
                My Journey of Transformation
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
              Status: Active
            </span>
          </div>

          <div className="text-xs text-slate-500 flex flex-wrap gap-x-4 gap-y-1">
            <span>
              <strong>Sankalp:</strong> {activeSankalp.number}. {activeSankalp.englishTitle}
            </span>
            {formattedCommitDate && (
              <span>
                <strong>Started:</strong> {formattedCommitDate}
              </span>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
            {activeSankalp.practicalSteps.map((step, idx) => (
              <div
                key={step}
                className="rounded-2xl bg-cream-50 border border-cream-100 p-3.5 flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-lg bg-navy-900 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-navy-900 leading-snug">
                  {step}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Nasha Mukti Movement Membership */}
        <section className="rounded-2xl bg-gradient-to-r from-[#0D1933] to-[#162B4E] text-white p-4 sm:p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Nasha Mukti Movement Member
            </div>
            <p className="text-xs sm:text-sm text-slate-200">
              {pass.nashaMuktiPledgeAccepted
                ? 'Personal Nasha Mukti Pledge Affirmed ✓ — Standing for clarity and freedom.'
                : 'Included with your Abhyudaya registration. Read the wisdom or affirm your personal pledge.'}
            </p>
          </div>
          <Link
            to="/sankalps/nasha-mukti"
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-extrabold text-white inline-flex items-center justify-center gap-1.5 shrink-0 transition"
          >
            <span>{pass.nashaMuktiPledgeAccepted ? 'View Movement' : 'Explore Sankalp →'}</span>
          </Link>
        </section>

        {/* Section E — Your Abhyudaya Event Pass */}
        <section className="rounded-3xl bg-navy-900 text-white p-5 sm:p-7 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Registration Confirmed • Free Entry
            </div>
            <h2 className="text-xl font-extrabold">Your Abhyudaya Event Pass</h2>
            <div className="text-xs text-slate-300 space-y-1">
              <div>
                <strong className="text-white">{pass.fullName}</strong> •{' '}
                <span className="text-amber-300 font-bold">{pass.registrationId}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-saffron-400" />
                Saturday, 6 February 2027 • 3:00 PM Onwards
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                CIDCO Ground, Kharghar, Navi Mumbai
              </div>
            </div>
          </div>

          <Link
            to="/pass"
            className="px-6 py-4 rounded-2xl bg-abhyudaya-cta text-white font-extrabold text-sm shadow-lg hover:opacity-95 transition inline-flex items-center justify-center gap-2 shrink-0"
          >
            <QrCode className="w-5 h-5" />
            View QR Pass
          </Link>
        </section>

        {/* Section D — Explore Other Sankalps */}
        <section className="space-y-4 pt-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900">
              Nine Sankalps. One Purpose.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Explore other ways to create a positive impact.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {SANKALPS.map((item) => {
              const isMine = item.id === activeSankalp.id;
              return (
                <Link
                  key={item.id}
                  to={`/sankalps/${item.slug}`}
                  className={`rounded-2xl p-4 border transition flex items-start gap-3.5 ${
                    isMine
                      ? 'bg-orange-50/80 border-saffron-500 ring-2 ring-saffron-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${item.accentFrom}, ${item.accentTo})`,
                    }}
                  >
                    <SankalpIcon iconKey={item.icon} className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold text-slate-400">
                        {item.number}
                      </span>
                      {isMine && (
                        <span className="px-2 py-0.5 rounded-full bg-saffron-500 text-white text-[10px] font-extrabold">
                          My Sankalp
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-sm text-navy-900 truncate">
                      {item.englishTitle}
                    </h3>
                    <p className="font-devanagari text-[11px] text-slate-500">
                      {item.hindiTitle}
                    </p>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {item.shortDescription}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* My Impact — Personal Invitation & Referral Link */}
        <MyImpactCard />

        {/* Section G — Today's Wisdom */}
        <DailyWisdomCard />
      </div>

      {/* Confirmation Dialog before Changing Active Sankalp */}
      {changeDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 backdrop-blur-sm p-4">
          <div className="max-w-md w-full rounded-2xl bg-white shadow-2xl overflow-hidden">
            <div className="bg-navy-900 text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">Change Your Active Sankalp?</h3>
              <button type="button" onClick={() => setChangeDialogOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Your current active Sankalp is{' '}
                <strong className="text-navy-900">
                  {activeSankalp.number}. {activeSankalp.englishTitle}
                </strong>
                . Selecting a new Sankalp will replace your currently active commitment.
              </p>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setChangeDialogOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
                >
                  Keep Current
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setChangeDialogOpen(false);
                    navigate('/sankalps');
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-abhyudaya-cta text-white text-xs font-extrabold shadow"
                >
                  Explore &amp; Choose New →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </ParticipantShell>
  );
}
