import { useCallback, useEffect, useRef, useState } from 'react';

interface UseInfiniteCarouselOptions {
  itemCount: number;
  speedPxPerSec?: number;
  resumeDelayMs?: number;
}

/**
 * Independent continuous horizontal marquee hook supporting:
 * - Seamless infinite wrap across duplicated track items ([...items, ...items])
 * - Sub-pixel smooth auto-scrolling via requestAnimationFrame
 * - Pause on hover / keyboard focus / manual interaction / touch swipe
 * - Prefers-reduced-motion respect
 */
export function useInfiniteCarousel({
  itemCount,
  speedPxPerSec = 38,
  resumeDelayMs = 2200,
}: UseInfiniteCarouselOptions) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const floatPosRef = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isTemporarilyPaused, setIsTemporarilyPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    setIsTemporarilyPaused(true);
    resumeTimerRef.current = window.setTimeout(() => {
      const el = trackRef.current;
      if (el) floatPosRef.current = el.scrollLeft;
      setIsTemporarilyPaused(false);
      resumeTimerRef.current = null;
    }, resumeDelayMs);
  }, [resumeDelayMs]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (itemCount === 0 || prefersReducedMotion || isHovered || isTemporarilyPaused) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const el = trackRef.current;
    if (el) {
      floatPosRef.current = el.scrollLeft;
    }

    const tick = (now: number) => {
      const dtSec = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const node = trackRef.current;
      if (node && node.scrollWidth > node.clientWidth) {
        const halfWidth = node.scrollWidth / 2;
        if (halfWidth > 0) {
          floatPosRef.current += speedPxPerSec * dtSec;
          if (floatPosRef.current >= halfWidth) {
            floatPosRef.current -= halfWidth;
          }
          node.scrollLeft = floatPosRef.current;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [itemCount, speedPxPerSec, prefersReducedMotion, isHovered, isTemporarilyPaused]);

  const step = useCallback(
    (direction: 'prev' | 'next', stepPx: number) => {
      const node = trackRef.current;
      if (!node || itemCount === 0) return;

      scheduleResume();
      const halfWidth = node.scrollWidth / 2;
      if (halfWidth <= 0) return;

      let baseLeft = node.scrollLeft;
      if (direction === 'prev' && baseLeft < stepPx) {
        baseLeft += halfWidth;
        node.scrollLeft = baseLeft;
      } else if (direction === 'next' && baseLeft >= halfWidth) {
        baseLeft -= halfWidth;
        node.scrollLeft = baseLeft;
      }

      const target =
        direction === 'next' ? baseLeft + stepPx : Math.max(0, baseLeft - stepPx);
      floatPosRef.current = target;
      node.scrollTo({ left: target, behavior: 'smooth' });
    },
    [itemCount, scheduleResume]
  );

  const handlers = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => {
      const node = trackRef.current;
      if (node) floatPosRef.current = node.scrollLeft;
      setIsHovered(false);
    },
    onFocusCapture: () => setIsHovered(true),
    onBlurCapture: () => setIsHovered(false),
    onTouchStart: () => setIsTemporarilyPaused(true),
    onTouchEnd: () => scheduleResume(),
  };

  return { trackRef, step, handlers };
}
