import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { guests } from '../../data/Guests';
import { Reveal } from './Reveal';

const AUTO_ROTATE_MS = 2000;

/**
 * Minimal auto-rotating showcase for "Visionaries & Spiritual Leaders" using `data/Guests.tsx`.
 * Features a single portrait, unified information card with inline honorific, counter, and Prev/Next controls.
 */
export const SpeakersShowcaseSection: React.FC = () => {
  const total = guests.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible',
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window === 'undefined'
      ? false
      : window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  // Automatically rotate every 2 seconds unless hovered (desktop), tab-hidden, or reduced-motion
  useEffect(() => {
    if (total <= 1 || isPausedByHover || !isTabVisible || prefersReducedMotion) {
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveIndex((idx) => (idx + 1) % total);
    }, AUTO_ROTATE_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [activeIndex, total, isPausedByHover, isTabVisible, prefersReducedMotion]);

  const goPrev = useCallback(() => {
    setActiveIndex((idx) => (idx - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((idx) => (idx + 1) % total);
  }, [total]);

  if (total === 0) {
    return null;
  }

  const safeIndex = activeIndex % total;
  const activeGuest = guests[safeIndex];

  return (
    <section
      id="speakers"
      aria-labelledby="speakers-heading"
      className="relative w-full py-12 sm:py-16 overflow-hidden bg-cream-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2.5">
            <p className="abhyudaya-eyebrow">THE GUIDING LIGHTS</p>
            <h2 id="speakers-heading" className="abhyudaya-heading">
              Visionaries &amp; Spiritual Leaders
            </h2>
            <p className="abhyudaya-subtitle">
              Be inspired by the visionaries and spiritual leaders who are coming together to guide,
              encourage and empower the next generation.
            </p>
          </div>
        </Reveal>

        {/* Clean Two-Element Showcase: Featured Portrait + Information Card */}
        <Reveal delayMs={60}>
          <div
            className="relative max-w-3xl mx-auto"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setIsPausedByHover(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') setIsPausedByHover(false);
            }}
          >
            {/* Featured Speaker Portrait */}
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md flex flex-col items-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 bottom-4 h-44 sm:h-52 rounded-full bg-amber-300/20 blur-3xl"
                />
                <div className="relative z-10 h-[250px] sm:h-[320px] lg:h-[360px] w-full flex items-end justify-center">
                  <img
                    key={activeGuest.slug}
                    src={activeGuest.img.src}
                    alt={`${activeGuest.honorific} ${activeGuest.name}`}
                    width={activeGuest.img.w}
                    height={activeGuest.img.h}
                    decoding="async"
                    className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_28px_rgba(20,38,75,0.14)] animate-speaker-fade"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 z-20 bg-gradient-to-t from-[#FBF6EA] via-[#FBF6EA]/75 to-transparent"
                />
              </div>
            </div>

            {/* Speaker Information Card (Ends Section Naturally) */}
            <div className="relative z-30 -mt-7 sm:-mt-10">
              <div className="abhyudaya-card p-5 sm:p-6 lg:p-7 shadow-[0_14px_40px_-14px_rgba(20,38,75,0.12)]">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-5">
                  <div key={`header-${activeGuest.slug}`} className="min-w-0 animate-speaker-fade">
                    <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] text-[#5F626B]">
                      GUEST AT ABHYUDAYA 2027
                    </p>

                    <h3 className="mt-1 text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-[#14264B] tracking-tight leading-snug break-words">
                      <span className="font-extrabold">{activeGuest.honorific}</span>{' '}
                      {activeGuest.name}
                    </h3>
                  </div>

                  {/* Counter & Navigation Buttons — Balanced Row on Mobile, Top-Right on Desktop */}
                  {total > 1 && (
                    <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto shrink-0 pt-0.5 sm:pt-0">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FBF6EA] border border-[#14264B]/[0.08] text-xs font-bold tabular-nums text-[#5F626B]">
                        {safeIndex + 1} of {total}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={goPrev}
                          aria-label="Previous speaker"
                          className="w-10 h-10 rounded-full bg-white border border-[#14264B]/12 text-[#14264B] flex items-center justify-center shadow-sm hover:border-[#F28A18] hover:text-[#F28A18] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28A18]/50"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          aria-label="Next speaker"
                          className="w-10 h-10 rounded-full bg-white border border-[#14264B]/12 text-[#14264B] flex items-center justify-center shadow-sm hover:border-[#F28A18] hover:text-[#F28A18] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28A18]/50"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <p
                  key={`bio-${activeGuest.slug}`}
                  className="mt-3 text-xs sm:text-sm text-[#5F626B] leading-relaxed animate-speaker-fade"
                >
                  {activeGuest.bio}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
