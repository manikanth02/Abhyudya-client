import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  HelpCircle,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AuthModal, type AuthModalMode } from '../components/AuthModal';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { Reveal } from '../components/Reveal';
import { useAuth } from '../context/AuthContext';
import { EVENT_CONFIG } from '../data/eventConfig';

export function EventInfoPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>('register');
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    EVENT_CONFIG.faqs[0]?.id ?? null
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openAuth = (mode: AuthModalMode) => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const handleRegisterAction = () => {
    if (!user) return openAuth('register');
    if (user.role === 'ADMIN') navigate('/admin');
    else if (user.role === 'SEVA_VOLUNTEER') navigate('/seva');
    else navigate('/dashboard');
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_CONFIG.fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      // Fallback safely ignored if clipboard API restricted
    }
  };

  const { contact, organizer, schedule, faqs } = EVENT_CONFIG;
  const hasDirectContact = Boolean(contact.email || contact.phone || contact.whatsapp);

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-navy-900 overflow-x-clip">
      <Navbar onOpenAuth={openAuth} />

      {/* SECTION 1 — EVENT HERO */}
      <section className="relative bg-abhyudaya-hero text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-saffron-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-royal-500/20 blur-3xl"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 relative z-10 animate-fade-up">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{EVENT_CONFIG.eventName} • Official Event Guide</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08]">
              Everything You Need to Know{' '}
              <span className="text-abhyudaya-gold">About Abhyudaya</span>
            </h1>

            <div className="space-y-2 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mx-auto">
              <p>
                Get ready to be part of an experience designed to inspire, empower and transform the way you look at life.
              </p>
              <p className="text-amber-100 font-medium">
                Discover the event details, plan your visit and get ready for Abhyudaya.
              </p>
            </div>

            {/* Key Quick-Fact Highlights from Centralized Config */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm px-4 py-3">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                  Date
                </span>
                <span className="mt-0.5 block text-sm font-extrabold text-white">
                  {EVENT_CONFIG.dayOfWeek}, {EVENT_CONFIG.dateLabel}
                </span>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm px-4 py-3">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                  Time
                </span>
                <span className="mt-0.5 block text-sm font-extrabold text-white">
                  {EVENT_CONFIG.startTime}
                </span>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm px-4 py-3">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                  Venue
                </span>
                <span className="mt-0.5 block text-sm font-extrabold text-white">
                  {EVENT_CONFIG.venueName}, Kharghar
                </span>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm px-4 py-3">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                  City
                </span>
                <span className="mt-0.5 block text-sm font-extrabold text-white">
                  {EVENT_CONFIG.city}, {EVENT_CONFIG.state}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleRegisterAction}
                className="min-h-[50px] px-7 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-abhyudaya-cta shadow-xl shadow-orange-600/30 hover:brightness-105 transition inline-flex items-center justify-center gap-2"
              >
                <span>{user ? 'Open My Pass & Dashboard' : 'Register Free'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={EVENT_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[50px] px-6 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-white/10 border border-white/25 hover:bg-white/[0.16] transition inline-flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4 text-amber-300" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* SECTION 2 — EVENT DETAILS */}
        <section id="event-details" className="w-full py-16 sm:py-20 bg-cream-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto space-y-2.5">
                <p className="abhyudaya-eyebrow">AT A GLANCE</p>
                <h2 className="abhyudaya-heading">Event Details</h2>
                <p className="abhyudaya-subtitle">
                  Confirmed schedule, venue location, entry pass policy, and organizer details for {EVENT_CONFIG.eventName}.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Event Date Card */}
              <Reveal delayMs={0}>
                <div className="abhyudaya-card p-6 h-full flex flex-col justify-between space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 text-[#F28A18] flex items-center justify-center">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#5F626B]">
                      Event Date
                    </p>
                    <h3 className="text-lg font-extrabold text-[#14264B]">
                      {EVENT_CONFIG.dateLabel}
                    </h3>
                    <p className="text-sm text-[#5F626B]">
                      {EVENT_CONFIG.dayOfWeek} • Walk-in &amp; pre-registered attendees welcome
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Event Timing Card */}
              <Reveal delayMs={50}>
                <div className="abhyudaya-card p-6 h-full flex flex-col justify-between space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#5F626B]">
                      Event Timing
                    </p>
                    <h3 className="text-lg font-extrabold text-[#14264B]">
                      {EVENT_CONFIG.startTime}
                    </h3>
                    {EVENT_CONFIG.endTime && (
                      <p className="text-sm text-[#5F626B]">Ends: {EVENT_CONFIG.endTime}</p>
                    )}
                    {EVENT_CONFIG.reportingTime && (
                      <p className="text-sm text-[#5F626B]">
                        Reporting: {EVENT_CONFIG.reportingTime}
                      </p>
                    )}
                    <p className="text-xs text-[#5F626B] inline-flex items-center gap-1.5 pt-0.5">
                      <Ticket className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>{EVENT_CONFIG.admissionLabel}</span>
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Venue Card */}
              <Reveal delayMs={100}>
                <div className="abhyudaya-card p-6 h-full flex flex-col justify-between space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-royal-600 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#5F626B]">
                      Venue
                    </p>
                    <h3 className="text-lg font-extrabold text-[#14264B]">
                      {EVENT_CONFIG.venueName}
                    </h3>
                    <div className="text-sm text-[#5F626B] leading-relaxed">
                      {EVENT_CONFIG.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                      {EVENT_CONFIG.postalCode && <p>PIN: {EVENT_CONFIG.postalCode}</p>}
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Organized By Card */}
              <Reveal delayMs={150}>
                <div className="abhyudaya-card p-6 h-full flex flex-col justify-between space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#5F626B]">
                      Organized By
                    </p>
                    <h3 className="text-lg font-extrabold text-[#14264B]">{organizer.name}</h3>
                    <p className="text-sm text-[#5F626B] leading-relaxed">
                      {organizer.subtitle}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SECTION 3 — LOCATION AND GOOGLE MAPS */}
        <section id="venue-map" className="w-full py-12 sm:py-16 bg-cream-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto space-y-2.5">
                <p className="abhyudaya-eyebrow">VENUE &amp; DIRECTIONS</p>
                <h2 className="abhyudaya-heading">Find Your Way to Abhyudaya</h2>
                <p className="abhyudaya-subtitle">
                  Plan your travel to {EVENT_CONFIG.venueName} in Kharghar, {EVENT_CONFIG.city}.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={60}>
              <div className="abhyudaya-card overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Address & Directions Panel */}
                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white">
                    <div className="space-y-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF6EA] border border-[#F28A18]/30 text-[11px] font-extrabold uppercase tracking-wider text-[#F28A18]">
                        <MapPin className="w-3.5 h-3.5" />
                        Event Venue
                      </span>

                      <div className="space-y-2">
                        <h3 className="text-2xl font-extrabold text-[#14264B]">
                          {EVENT_CONFIG.venueName}
                        </h3>
                        <p className="text-sm sm:text-base text-[#5F626B] select-all leading-relaxed">
                          {EVENT_CONFIG.fullAddress}
                          {EVENT_CONFIG.postalCode ? ` — ${EVENT_CONFIG.postalCode}` : ''}
                        </p>
                        {EVENT_CONFIG.coordinates && (
                          <p className="text-xs font-mono text-[#5F626B] select-all">
                            {EVENT_CONFIG.coordinates.lat}, {EVENT_CONFIG.coordinates.lng}
                          </p>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-[#5F626B] leading-relaxed">
                        Open live turn-by-turn navigation directly in Google Maps or copy the venue address for your cab or group travel.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                      <a
                        href={EVENT_CONFIG.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] px-6 py-3 rounded-2xl bg-abhyudaya-cta text-white font-extrabold text-sm shadow-lg shadow-orange-500/20 hover:brightness-105 transition inline-flex items-center justify-center gap-2"
                      >
                        <Navigation className="w-4 h-4" />
                        <span>Get Directions in Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-90" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#FBF6EA] hover:bg-[#F5EFE0] border border-[#14264B]/10 text-[#14264B] font-extrabold text-xs sm:text-sm transition inline-flex items-center justify-center gap-2"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-700" />
                            <span className="text-emerald-700">Address Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copy Venue Address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right Responsive Google Map */}
                  <div className="lg:col-span-7 min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] bg-slate-100 border-t lg:border-t-0 lg:border-l border-[#14264B]/[0.08]">
                    <iframe
                      title={`${EVENT_CONFIG.venueName} — Google Maps`}
                      src={EVENT_CONFIG.googleMapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] border-0"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 4 — EVENT SCHEDULE / WHAT TO EXPECT */}
        <section id="event-schedule" className="w-full py-12 sm:py-16 bg-cream-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto space-y-2.5">
                <p className="abhyudaya-eyebrow">PROGRAMME LINEUP</p>
                <h2 className="abhyudaya-heading">What Awaits You at Abhyudaya?</h2>
                <p className="abhyudaya-subtitle">
                  Official session schedule and timings for {EVENT_CONFIG.dateLabel}.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={60}>
              {schedule.length > 0 ? (
                <div className="abhyudaya-card p-6 sm:p-8">
                  <ol className="relative border-l-2 border-[#F28A18]/30 pl-6 space-y-7">
                    {schedule.map((item) => (
                      <li key={item.id} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#F28A18] ring-4 ring-[#FBF6EA]"
                        />
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FBF6EA] border border-[#F28A18]/30 text-xs font-extrabold text-[#F28A18]">
                            {item.startTime}
                            {item.endTime ? ` – ${item.endTime}` : ''}
                          </span>
                          {item.category && (
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F626B]">
                              {item.category}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-extrabold text-[#14264B]">{item.title}</h3>
                        {item.speaker && (
                          <p className="text-xs font-bold text-royal-600 mt-0.5">{item.speaker}</p>
                        )}
                        <p className="text-sm text-[#5F626B] leading-relaxed mt-1">
                          {item.description}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div className="abhyudaya-card p-8 sm:p-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#F28A18] flex items-center justify-center mx-auto">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#14264B]">
                    Event Schedule Coming Soon
                  </h3>
                  <p className="text-sm sm:text-base text-[#5F626B] max-w-xl mx-auto leading-relaxed">
                    {EVENT_CONFIG.scheduleNotice}
                  </p>
                </div>
              )}
            </Reveal>
          </div>
        </section>

        {/* SECTION 5 — CONTACT AND ASSISTANCE */}
        <section id="contact-assistance" className="w-full py-12 sm:py-16 bg-cream-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto space-y-2.5">
                <p className="abhyudaya-eyebrow">SUPPORT &amp; GUIDANCE</p>
                <h2 className="abhyudaya-heading">Need Help? We&apos;re Here for You.</h2>
                <p className="abhyudaya-subtitle">
                  Official organizer information and participant assistance channels for {EVENT_CONFIG.eventName}.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Conditional Email Support */}
              {contact.email && (
                <Reveal delayMs={0}>
                  <a
                    href={`mailto:${contact.email}`}
                    className="abhyudaya-card p-6 h-full flex items-start gap-4 hover:shadow-md transition"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 text-royal-600 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#5F626B]">
                        Email Support
                      </p>
                      <p className="text-base font-extrabold text-[#14264B] break-all">
                        {contact.email}
                      </p>
                      <span className="inline-block text-xs font-bold text-royal-600">
                        Send an email &rarr;
                      </span>
                    </div>
                  </a>
                </Reveal>
              )}

              {/* Conditional Phone Support */}
              {contact.phone && (
                <Reveal delayMs={40}>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                    className="abhyudaya-card p-6 h-full flex items-start gap-4 hover:shadow-md transition"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-orange-50 text-[#F28A18] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#5F626B]">
                        Phone Support
                      </p>
                      <p className="text-base font-extrabold text-[#14264B]">{contact.phone}</p>
                      <span className="inline-block text-xs font-bold text-[#F28A18]">
                        Tap to call &rarr;
                      </span>
                    </div>
                  </a>
                </Reveal>
              )}

              {/* Conditional WhatsApp Support */}
              {contact.whatsapp && (
                <Reveal delayMs={80}>
                  <a
                    href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="abhyudaya-card p-6 h-full flex items-start gap-4 hover:shadow-md transition"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#5F626B]">
                        WhatsApp Support
                      </p>
                      <p className="text-base font-extrabold text-[#14264B]">{contact.whatsapp}</p>
                      <span className="inline-block text-xs font-bold text-emerald-700">
                        Chat on WhatsApp &rarr;
                      </span>
                    </div>
                  </a>
                </Reveal>
              )}

              {/* Verified Organizer Information Card */}
              <Reveal delayMs={hasDirectContact ? 100 : 0} className={hasDirectContact ? '' : 'md:col-span-2'}>
                <div className="abhyudaya-card p-6 h-full flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-amber-50 text-[#F28A18] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#5F626B]">
                      Organizing Team &amp; On-Site Help
                    </p>
                    <h3 className="text-base font-extrabold text-[#14264B]">{organizer.name}</h3>
                    <p className="text-sm text-[#5F626B] leading-relaxed">
                      {organizer.supportNote}
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Official Social Handle (only shown when configured) */}
              {organizer.instagramHandle && organizer.instagramUrl && (
                <Reveal delayMs={120}>
                  <a
                    href={organizer.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="abhyudaya-card p-6 h-full flex items-start gap-4 hover:shadow-md transition"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center shrink-0">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#5F626B]">
                        Official Updates
                      </p>
                      <p className="text-base font-extrabold text-[#14264B]">
                        {organizer.instagramHandle}
                      </p>
                      <span className="inline-block text-xs font-bold text-[#F28A18]">
                        Follow on Instagram &rarr;
                      </span>
                    </div>
                  </a>
                </Reveal>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 6 — FREQUENTLY ASKED QUESTIONS */}
        <section id="event-faq" className="w-full py-12 sm:py-16 bg-cream-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto space-y-2.5">
                <p className="abhyudaya-eyebrow">COMMON QUESTIONS</p>
                <h2 className="abhyudaya-heading">Frequently Asked Questions</h2>
                <p className="abhyudaya-subtitle">
                  Quick answers about registration, venue entry, and attending with friends.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={60}>
              <div className="space-y-3">
                {faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-2xl bg-white border border-[#14264B]/[0.08] shadow-sm overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FBF6EA]/50 transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-[#14264B]">
                          <HelpCircle className="w-4 h-4 text-[#F28A18] shrink-0" />
                          <span>{faq.question}</span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#5F626B] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#F28A18]' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-4 pt-1 text-sm text-[#5F626B] leading-relaxed border-t border-[#14264B]/[0.06]">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 7 — FINAL REGISTRATION CTA */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-16 sm:pb-20 w-full">
          <Reveal>
            <div className="rounded-3xl bg-abhyudaya-ribbon p-7 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-2.5 max-w-2xl text-center lg:text-left">
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                  Be Part of the Abhyudaya Experience
                </h2>
                <p className="text-sm sm:text-base text-white/95 font-medium">
                  Join us for an opportunity to learn, reflect, connect and discover a meaningful direction in life.
                </p>
              </div>

              <button
                type="button"
                onClick={handleRegisterAction}
                className="min-h-[50px] px-7 py-3.5 rounded-2xl bg-navy-900 hover:bg-navy-950 text-white font-extrabold text-sm sm:text-base shadow-xl transition inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>{user ? 'Open My Pass & Dashboard' : 'Register Free'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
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
