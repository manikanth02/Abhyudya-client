import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SPONSORS } from '../data/homepageMedia';
import { useInfiniteCarousel } from '../hooks/useInfiniteCarousel';
import { Reveal } from './Reveal';

const LOGO_STEP_PX = 248;

/**
 * Independent auto-scrolling partner showcase featuring clean Sponsor logo tiles.
 * Shares the unified warm cream page background and subtle white card surfaces.
 */
export const SponsorsCarouselSection: React.FC = () => {
  const sponsors = SPONSORS;
  const { trackRef, step, handlers } = useInfiniteCarousel({
    itemCount: sponsors.length,
    speedPxPerSec: 44,
  });

  if (sponsors.length === 0) {
    return null;
  }

  const loopItems = sponsors.length > 1 ? [...sponsors, ...sponsors] : sponsors;

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="relative w-full py-16 sm:py-20 overflow-hidden bg-cream-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="abhyudaya-eyebrow">POWERED BY OUR PARTNERS</p>
            <h2 id="sponsors-heading" className="abhyudaya-heading">
              Our Sponsors
            </h2>
            <p className="abhyudaya-subtitle">
              Grateful to the institutions and partners supporting this youth movement.
            </p>
          </div>

          {sponsors.length > 1 && (
            <div className="flex items-center gap-2.5 self-start sm:self-end shrink-0">
              <button
                type="button"
                onClick={() => step('prev', LOGO_STEP_PX)}
                aria-label="Previous sponsor"
                className="w-11 h-11 rounded-full bg-white border border-[#14264B]/10 text-navy-900 flex items-center justify-center shadow-sm hover:border-[#F28A18]/60 hover:text-[#F28A18] hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28A18]/40"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => step('next', LOGO_STEP_PX)}
                aria-label="Next sponsor"
                className="w-11 h-11 rounded-full bg-white border border-[#14264B]/10 text-navy-900 flex items-center justify-center shadow-sm hover:border-[#F28A18]/60 hover:text-[#F28A18] hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28A18]/40"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </Reveal>
      </div>

      <Reveal delayMs={60} className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 z-10 bg-gradient-to-r from-[#FBF6EA] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 z-10 bg-gradient-to-l from-[#FBF6EA] to-transparent"
        />

        <div
          ref={trackRef}
          role="region"
          aria-label="Sponsors and partners carousel"
          {...handlers}
          className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar py-2 select-none items-center"
        >
          {loopItems.map((sponsor, idx) => {
            const isClone = idx >= sponsors.length;
            return (
              <div
                key={`${sponsor.id}-${idx}`}
                aria-hidden={isClone || undefined}
                title={sponsor.name}
                className="group shrink-0 w-[196px] sm:w-[224px] h-28 sm:h-32 rounded-3xl bg-white border border-[#14264B]/[0.08] shadow-sm hover:shadow-md hover:border-[#F28A18]/30 px-5 py-4 flex items-center justify-center transition-all duration-300"
              >
                <img
                  src={sponsor.imageUrl}
                  alt={isClone ? '' : sponsor.name}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="max-h-[76px] sm:max-h-[88px] w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
};
