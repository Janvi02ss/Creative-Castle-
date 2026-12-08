import { useEffect, useRef, useState } from 'react';
import { ArrowUp, RotateCcw, Sparkles } from 'lucide-react';
import founderPhoto from '../assets/janvi-gupta-founder-photo.jpg';
import { ABOUT_CONTENT } from '../data/websiteContent';
import { RevealSection } from './RevealSection';

export function AboutSection() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [touchRevealed, setTouchRevealed] = useState(false);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setScrollProgress(1);
      return;
    }

    const updateProgress = () => {
      const el = frameRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Begins unveiling as top of card enters lower 88% of screen, finishes by 36% from top
      const start = vh * 0.9;
      const end = vh * 0.34;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress((prev) => Math.max(prev, clamped));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const effectiveProgress = touchRevealed ? 1 : scrollProgress;
  const isRevealed = effectiveProgress >= 0.96;

  const handleTouchReveal = (clientX: number, clientY: number) => {
    const el = frameRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      setPointerPos({
        x: ((clientX - rect.left) / rect.width) * 100,
        y: ((clientY - rect.top) / rect.height) * 100,
      });
    }
    setTouchRevealed(true);
  };

  const handleReset = () => {
    setTouchRevealed(false);
    setScrollProgress(0);
    setPointerPos(null);
  };

  return (
    <RevealSection id="about" className="bg-white py-20 lg:py-28 border-b border-[#29252B]/10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Portrait column: Scroll-driven & Touch-triggered pop-up unveil */}
          <div className="lg:col-span-5">
            <div
              ref={frameRef}
              onClick={(e) => handleTouchReveal(e.clientX, e.clientY)}
              onTouchStart={(e) => {
                const touch = e.touches[0];
                if (touch) handleTouchReveal(touch.clientX, touch.clientY);
              }}
              onPointerMove={(e) => {
                if (e.pointerType === 'touch' || e.buttons > 0) {
                  handleTouchReveal(e.clientX, e.clientY);
                }
              }}
              className="group relative h-full min-h-[400px] max-h-[540px] overflow-hidden rounded-2xl border border-[#29252B]/15 bg-gradient-to-br from-[#F7E5EF] via-[#FFF9F2] to-[#F4F16A]/60 cursor-pointer select-none"
            >
              {/* Photo rising and popping smoothly into view based on scroll or touch */}
              <div
                style={{
                  transform: `translate3d(0, ${(1 - effectiveProgress) * 56}px, 0) scale(${
                    0.86 + effectiveProgress * 0.14
                  })`,
                  opacity: Math.min(1, 0.08 + effectiveProgress * 0.92),
                  clipPath: `inset(${(1 - effectiveProgress) * 100}% 0% 0% 0% round 16px)`,
                }}
                className="h-full w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <img
                  src={founderPhoto}
                  alt="Janvi Gupta, Founder of Creative Castle"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Blush & Lemon Reveal Curtain visible prior to touch/scroll completion */}
              <div
                aria-hidden={isRevealed}
                style={{
                  opacity: isRevealed ? 0 : Math.max(0, 1 - effectiveProgress * 1.15),
                  transform: `translate3d(0, ${-effectiveProgress * 28}px, 0)`,
                }}
                className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-8 text-center transition-all duration-500 ${
                  isRevealed ? 'invisible' : 'visible'
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#29252B]/15 bg-white shadow-sm animate-float-bob">
                  <ArrowUp className="h-5 w-5 text-[#B2477F]" aria-hidden="true" />
                </div>
                <p className="font-display mt-4 text-lg font-bold text-[#29252B]">
                  Touch or scroll to meet Janvi
                </p>
                <p className="mt-1.5 text-xs text-[#29252B]/70">
                  Scroll down or tap here to pop up the portrait
                </p>
              </div>

              {/* Soft touch ripple feedback */}
              {pointerPos && (
                <span
                  aria-hidden="true"
                  style={{ left: `${pointerPos.x}%`, top: `${pointerPos.y}%` }}
                  className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F4F16A] opacity-0 animate-ping"
                />
              )}

              {/* Corner interactive replay / reveal control */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (isRevealed) {
                    handleReset();
                  } else {
                    setTouchRevealed(true);
                  }
                }}
                className="absolute right-3.5 bottom-3.5 z-10 inline-flex items-center gap-1.5 rounded-lg border border-[#29252B]/15 bg-white/92 px-3 py-1.5 text-xs font-semibold text-[#29252B] backdrop-blur-xs hover:bg-[#F4F16A] transition-colors cursor-pointer"
              >
                {isRevealed ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Replay unveil</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5 text-[#B2477F]" aria-hidden="true" />
                    <span>Reveal photo</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Editorial copy column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#B2477F] uppercase">
              {ABOUT_CONTENT.eyebrow}
            </p>

            <h2 className="font-display mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-tight tracking-tight text-[#29252B] text-balance">
              {ABOUT_CONTENT.heading}
            </h2>

            {/* Founder credentials as clean unboxed typography */}
            <div className="mt-6 border-y border-[#29252B]/12 py-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-lg font-bold text-[#29252B]">
                  {ABOUT_CONTENT.name}
                </span>
                <span className="text-[#29252B]/35" aria-hidden="true">
                  ·
                </span>
                <span className="text-sm font-medium text-[#B2477F]">
                  {ABOUT_CONTENT.role}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#29252B]/75">
                {ABOUT_CONTENT.education}
              </p>
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#29252B]/85 max-w-2xl">
              {ABOUT_CONTENT.body}
            </p>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
