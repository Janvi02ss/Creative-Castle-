import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_CONTENT, SERVICES_CONTENT } from '../data/websiteContent';

interface HeroSectionProps {
  onNavigateContact: (presetSubject?: string) => void;
}

const SERVICE_MARQUEE_ITEMS = SERVICES_CONTENT.items.map((service) => service.name);

export function HeroSection({ onNavigateContact }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-[#FFF9F2]">
      {/* Sweeping organic wave ribbon & soft ambient pink/yellow glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-ambient-drift absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#E65AA6]/14 blur-3xl" />
        <div className="animate-ambient-drift-reverse absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#F4F16A]/35 blur-3xl" />

        <svg
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
          className="animate-wave-sway absolute top-1/2 left-0 w-[108%] -translate-y-1/2 opacity-80"
        >
          <path
            d="M-60 280C180 120 340 360 580 220C820 80 1010 340 1260 190C1360 130 1440 170 1500 200"
            stroke="#F7E5EF"
            strokeWidth="84"
            strokeLinecap="round"
          />
          <path
            d="M-40 300C210 155 370 355 615 215C860 75 1030 315 1290 175"
            stroke="#E65AA6"
            strokeOpacity="0.18"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-5xl px-6 pt-16 pb-20 lg:px-8 lg:pt-24 lg:pb-28 text-center">
        <p className="animate-nav-item text-xs font-semibold tracking-[0.2em] text-[#B2477F] uppercase">
          {HERO_CONTENT.eyebrow}
        </p>

        {/* Kinetic word-by-word animated headline */}
        <h1
          aria-label={HERO_CONTENT.headline}
          className="font-display mx-auto mt-6 max-w-4xl text-[clamp(2.5rem,5.2vw,4.35rem)] font-bold leading-[1.08] tracking-tight text-[#29252B] text-balance"
        >
          <span className="animate-word-rise mr-[0.24em]" style={{ animationDelay: '40ms' }}>
            Ideas
          </span>
          <span className="animate-word-rise mr-[0.24em]" style={{ animationDelay: '120ms' }}>
            deserve
          </span>
          <span className="animate-word-rise mr-[0.24em]" style={{ animationDelay: '200ms' }}>
            to
          </span>
          <span className="animate-word-rise mr-[0.24em]" style={{ animationDelay: '280ms' }}>
            be
          </span>
          <span
            className="animate-word-rise mr-[0.24em] text-[#B2477F]"
            style={{ animationDelay: '360ms' }}
          >
            designed
          </span>
          <span
            className="animate-word-rise relative inline-block px-1.5"
            style={{ animationDelay: '440ms' }}
          >
            <span
              aria-hidden="true"
              className="animate-highlight-sweep absolute inset-x-0 bottom-1.5 -z-10 h-[36%] rounded-md bg-[#F4F16A]"
            />
            differently.
          </span>
        </h1>

        <p
          className="animate-nav-item mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#29252B]/80 sm:text-lg"
          style={{ animationDelay: '480ms' }}
        >
          {HERO_CONTENT.description}
        </p>

        {/* Primary & Secondary CTAs */}
        <div
          className="animate-nav-item mt-9 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: '560ms' }}
        >
          <a
            href="#work"
            className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#29252B] px-6 py-3 text-sm font-semibold text-[#FFF9F2] hover:bg-[#B2477F] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0"
          >
            <span>{HERO_CONTENT.primaryCta}</span>
            <ArrowDownRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => onNavigateContact()}
            className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#29252B]/25 bg-white/95 px-6 py-3 text-sm font-semibold text-[#29252B] hover:border-[#E65AA6] hover:bg-[#F7E5EF]/60 hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{HERO_CONTENT.secondaryCta}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Updated Brand Line */}
        <div className="mx-auto mt-12 inline-flex items-center justify-center border-t border-[#29252B]/12 pt-6">
          <span className="font-display text-sm font-bold tracking-[0.2em] text-[#29252B]">
            {HERO_CONTENT.brandLine}
          </span>
        </div>
      </div>

      {/* Services-only animated marquee ribbon */}
      <div className="relative border-y border-[#29252B]/10 bg-[#F7E5EF]/75 py-3.5 overflow-hidden" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-9 whitespace-nowrap text-xs font-semibold tracking-[0.14em] text-[#29252B]/85 uppercase">
          {[...SERVICE_MARQUEE_ITEMS, ...SERVICE_MARQUEE_ITEMS, ...SERVICE_MARQUEE_ITEMS].map(
            (serviceName, idx) => (
              <span key={`${serviceName}-${idx}`} className="inline-flex items-center gap-9">
                <span>{serviceName}</span>
                <span className="inline-block h-2 w-2 rounded-full bg-[#E65AA6]" />
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
