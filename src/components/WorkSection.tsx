import { ArrowUpRight } from 'lucide-react';
import { WORK_CONTENT } from '../data/websiteContent';
import { RevealSection } from './RevealSection';

export function WorkSection() {
  return (
    <RevealSection id="work" className="relative bg-white py-20 lg:py-28 border-b border-[#29252B]/10 overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#B2477F] uppercase">
            {WORK_CONTENT.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-tight tracking-tight text-[#29252B] text-balance">
            {WORK_CONTENT.heading}
          </h2>
        </div>

        {/* Animated Direct Behance Link Card */}
        <div className="mt-12 mx-auto max-w-3xl relative">
          {/* Subtle floating orbital accent ring */}
          <div
            aria-hidden="true"
            className="animate-ambient-drift pointer-events-none -top-5 -right-5 absolute h-20 w-20 rounded-full border-2 border-dashed border-[#E65AA6]/45"
          />
          <div
            aria-hidden="true"
            className="animate-ambient-drift-reverse pointer-events-none -bottom-4 -left-4 absolute h-16 w-16 rounded-full bg-[#F4F16A]/70 blur-xs"
          />

          <a
            href={WORK_CONTENT.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden rounded-2xl border border-[#29252B]/15 bg-gradient-to-r from-[#F7E5EF] via-[#FFF9F2] to-[#F4F16A]/70 p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E65AA6] hover:shadow-[0_22px_48px_-20px_rgba(230,90,166,0.5)]"
          >
            {/* Hover shimmer streak */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-700 group-hover:translate-x-[420%]"
            />

            <div className="relative text-center sm:text-left">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B2477F] uppercase">
                Behance
              </p>
              <p className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[#29252B] break-all">
                {WORK_CONTENT.behanceLabel}
              </p>
            </div>

            <span className="relative inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#29252B] px-6 py-3 text-sm font-semibold text-[#FFF9F2] group-hover:bg-[#B2477F] transition-colors whitespace-nowrap shrink-0">
              <span>{WORK_CONTENT.behanceCta}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </RevealSection>
  );
}
