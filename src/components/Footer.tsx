import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import logoOriginal from '../assets/creative-castle-logo-original.webp';
import { FOOTER_CONTENT } from '../data/websiteContent';

export function Footer() {
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const [drawKey, setDrawKey] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = logoWrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const replayWriteC = () => {
    setHasEntered(true);
    setDrawKey((prev) => prev + 1);
  };

  return (
    <footer className="bg-white text-[#29252B]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Left spacer for true centering on desktop */}
          <div className="hidden md:block md:col-span-3" aria-hidden="true" />

          {/* Center: Borderless animated Creative Castle logo with C stroke-write reveal + Tagline */}
          <div className="md:col-span-6 flex flex-col items-center text-center">
            <div
              ref={logoWrapRef}
              onClick={replayWriteC}
              onMouseEnter={replayWriteC}
              title="Creative Castle"
              className="relative flex items-center justify-center cursor-pointer"
            >
              {/* Animated C-stroke drawing in over the logo emblem (no square box behind logo) */}
              {hasEntered && (
                <svg
                  key={`c-write-${drawKey}`}
                  viewBox="0 0 180 150"
                  fill="none"
                  className="pointer-events-none absolute -top-2 left-1/2 h-28 w-36 -translate-x-1/2 z-10"
                  aria-hidden="true"
                >
                  <path
                    d="M126 98 H46 V46 C46 22, 66 12, 90 12 C116 12, 134 26, 134 52 V76 H76 V42 H108 V62"
                    stroke="#F4F16A"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-c-write"
                  />
                </svg>
              )}

              <div
                key={`logo-${drawKey}`}
                className={hasEntered ? 'animate-footer-rise' : 'opacity-15'}
              >
                <img
                  src={logoOriginal}
                  alt="Creative Castle original logo"
                  className="animate-footer-float h-28 w-auto object-contain"
                />
              </div>
            </div>

            <p className="font-display mt-5 text-base font-semibold text-[#29252B]">
              {FOOTER_CONTENT.tagline}
            </p>
          </div>

          {/* Right: Scroll-to-Top action */}
          <div className="md:col-span-3 flex justify-center md:justify-end">
            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Scroll back to top"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-[#29252B]/15 bg-[#FFF9F2] px-5 py-3 text-xs font-semibold text-[#29252B] hover:border-[#E65AA6] hover:bg-[#F4F16A] transition-all duration-150 cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#29252B]/10 pt-6 text-xs text-[#29252B]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{FOOTER_CONTENT.copyright}</p>
          <p className="font-semibold tracking-[0.14em] text-[#29252B]/80">
            {FOOTER_CONTENT.brandLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
