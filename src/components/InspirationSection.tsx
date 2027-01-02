import { ArrowUpRight, Play } from 'lucide-react';
import { Reveal } from './Reveal';

const PRABHUPADA_JOURNEY_VIDEO_URL = 'https://www.youtube.com/watch?v=u9LcNHccMyM';

export function InspirationSection() {
  return (
    <section
      id="inspiration-prabhupada"
      aria-labelledby="inspiration-heading"
      className="w-full py-16 sm:py-20 bg-cream-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column — Srila Prabhupada Portrait in Clean Framed Surface */}
          <Reveal className="lg:col-span-5">
            <div className="abhyudaya-card p-2.5 sm:p-3 max-w-md mx-auto lg:max-w-none">
              <div className="relative rounded-2xl overflow-hidden bg-navy-950 aspect-[1354/1162]">
                <img
                  src="/hero/prabhupadaIMage.png"
                  alt="His Divine Grace A.C. Bhaktivedanta Swami Srila Prabhupada"
                  width={1354}
                  height={1162}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain object-center select-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4">
                  <p className="text-[11px] sm:text-xs font-bold text-amber-100/95 tracking-wide">
                    His Divine Grace A.C. Bhaktivedanta Swami Srila Prabhupada
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column — Consistent Heading, Story, Quote Card & Video CTA */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="space-y-5">
              <div className="space-y-2.5">
                <p className="abhyudaya-eyebrow">OUR INSPIRATION</p>

                <h2 id="inspiration-heading" className="abhyudaya-heading">
                  Srila Prabhupada: A Life That Changed the World
                </h2>

                <p className="text-base sm:text-lg font-bold text-navy-900/90 leading-snug pt-0.5">
                  He didn&apos;t wait for the perfect circumstances. He became the instrument of a remarkable transformation.
                </p>
              </div>

              <div className="abhyudaya-subtitle space-y-3">
                <p>
                  At the age of 69, when most people consider slowing down, Srila Prabhupada crossed the ocean to America with little money, carrying nothing but an unwavering faith in Krishna and a mission to share the wisdom of the Bhagavad Gita.
                </p>
                <p>
                  He began speaking to young people in the streets of New York, including the hippies who were searching for meaning, identity and direction in life.
                </p>
                <p>
                  What began with a handful of young seekers grew into a worldwide spiritual movement.
                </p>
                <p>
                  Through extraordinary determination, compassion and devotion, he introduced Krishna consciousness to the world, established temples, inspired thousands and translated timeless Vedic wisdom into books that continue to transform lives.
                </p>
              </div>

              {/* Refined White Quote Card with Warm Accent Indicator */}
              <div className="rounded-2xl bg-white border border-[#14264B]/[0.08] shadow-sm px-5 py-4 flex items-stretch gap-3.5">
                <span
                  aria-hidden="true"
                  className="w-1 rounded-full bg-[#F28A18] shrink-0"
                />
                <p className="text-sm sm:text-base font-bold text-[#14264B] leading-snug">
                  &ldquo;Your life has a higher purpose. Discover it. Live it. Share it.&rdquo;
                </p>
              </div>

              {/* Standardized Interactive Video Experience CTA */}
              <a
                href={PRABHUPADA_JOURNEY_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-3xl bg-navy-900 hover:bg-navy-950 border border-[#14264B]/10 p-4 sm:p-5 text-white shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-[#F28A18] text-white flex items-center justify-center shadow-md shadow-orange-600/25 shrink-0 mt-0.5 group-hover:scale-105 transition-transform duration-200">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-extrabold text-amber-200 leading-snug">
                        One Man. One Mission. A Worldwide Movement.
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                        Discover the extraordinary journey of Srila Prabhupada and how his vision transformed the lives of young people across the world.
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-2xl bg-white/10 group-hover:bg-[#F28A18] border border-white/15 group-hover:border-transparent text-xs font-extrabold text-white transition-colors shrink-0 self-start sm:self-center">
                    <span>Explore His Journey</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-amber-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
