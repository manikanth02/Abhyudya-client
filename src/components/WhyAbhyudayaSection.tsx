import React from 'react';
import { EVENT_EXPERIENCES } from '../data/homepageMedia';
import { Reveal } from './Reveal';

/**
 * Uniform, symmetrical image-card gallery for "Why You Shouldn't Miss Abhyudaya".
 * Desktop: 4 columns × 2 rows of equal-sized cards; Tablet: 2 × 4; Mobile: 1 × 8.
 */
export const WhyAbhyudayaSection: React.FC = () => {
  const experiences = EVENT_EXPERIENCES;

  if (experiences.length === 0) {
    return null;
  }

  return (
    <section
      id="event-info"
      aria-labelledby="why-abhyudaya-heading"
      className="w-full py-12 sm:py-16 bg-cream-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <p className="abhyudaya-eyebrow">ONE EVENING TOGETHER</p>
            <h2 id="why-abhyudaya-heading" className="abhyudaya-heading">
              Why You Shouldn&apos;t Miss Abhyudaya
            </h2>
            <p className="abhyudaya-subtitle">
              Experience an unforgettable evening of inspiration, devotion, culture, and meaningful connections.
            </p>
          </div>
        </Reveal>

        {/* Symmetrical Responsive Grid: 1 col mobile, 2 cols tablet, 4 equal cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {experiences.map((item, idx) => (
            <Reveal key={item.id} delayMs={Math.min(idx * 35, 180)}>
              <article className="group relative h-[215px] sm:h-[220px] lg:h-[205px] w-full rounded-3xl overflow-hidden bg-navy-950 shadow-sm hover:shadow-xl transition-all duration-300 border border-[#14264B]/[0.08]">
                <img
                  src={item.imageUrl}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${item.objectPositionClass} transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
                />

                {/* Smooth dark bottom scrim preserving high-contrast readable white text */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/45 to-transparent transition-opacity duration-300"
                />

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end z-10">
                  <span className="inline-flex w-fit items-center px-2.5 py-0.5 rounded-full bg-navy-950/45 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300 mb-1.5">
                    {item.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-white tracking-tight leading-snug drop-shadow-sm">
                    {item.title}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
