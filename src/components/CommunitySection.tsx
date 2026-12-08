import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMMUNITY_CONTENT } from '../data/websiteContent';
import { RevealSection } from './RevealSection';

const PILLARS = COMMUNITY_CONTENT.pillars;

export function CommunitySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = PILLARS[activeIndex];

  const handleTouchNode = (index: number) => {
    setActiveIndex(index);
  };

  const handleAdvanceNext = () => {
    setActiveIndex((prev) => (prev + 1) % PILLARS.length);
  };

  // Place 5 nodes evenly around a 360° circle starting at the top (-90°)
  const radius = 132;
  const center = 175;
  const wheelRotationDeg = -(activeIndex * 72);

  return (
    <RevealSection id="community" className="bg-[#FFF9F2] py-20 lg:py-28 border-b border-[#29252B]/10 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#B2477F] uppercase">
            {COMMUNITY_CONTENT.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-tight tracking-tight text-[#29252B] text-balance">
            {COMMUNITY_CONTENT.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#29252B]/80">
            {COMMUNITY_CONTENT.body}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Interactive Animated Circular Infographic */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative h-[350px] w-[350px] sm:h-[370px] sm:w-[370px] flex items-center justify-center">
              {/* Outer slow-rotating dashed orbit ring */}
              <svg
                viewBox="0 0 350 350"
                className="animate-spin-slow pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="175"
                  cy="175"
                  r="132"
                  fill="none"
                  stroke="#E65AA6"
                  strokeOpacity="0.4"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                />
                <circle
                  cx="175"
                  cy="175"
                  r="102"
                  fill="none"
                  stroke="#29252B"
                  strokeOpacity="0.12"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Rotating pointer indicator aligned to active node */}
              <div
                aria-hidden="true"
                style={{ transform: `rotate(${-wheelRotationDeg}deg)` }}
                className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out"
              >
                <div className="mx-auto mt-[38px] h-10 w-[2px] bg-[#E65AA6]" />
              </div>

              {/* 5 Touch/Click Orbital Pillar Nodes */}
              {PILLARS.map((pillar, index) => {
                const angleRad = ((index * 72 - 90) * Math.PI) / 180;
                const x = center + radius * Math.cos(angleRad);
                const y = center + radius * Math.sin(angleRad);
                const isActive = index === activeIndex;

                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => handleTouchNode(index)}
                    aria-pressed={isActive}
                    aria-label={pillar.title}
                    style={{
                      left: `${(x / 350) * 100}%`,
                      top: `${(y / 350) * 100}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 flex-col items-center justify-center rounded-full border text-xs font-bold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'scale-115 border-[#29252B] bg-[#F4F16A] text-[#29252B] shadow-[0_8px_20px_-6px_rgba(230,90,166,0.55)] z-20'
                        : 'border-[#29252B]/20 bg-white text-[#29252B] hover:border-[#E65AA6] hover:bg-[#F7E5EF] z-10'
                    }`}
                  >
                    <span className="font-display tabular-nums">{pillar.number}</span>
                  </button>
                );
              })}

              {/* Center Interactive Core */}
              <button
                type="button"
                onClick={handleAdvanceNext}
                className="relative z-20 flex h-44 w-44 flex-col items-center justify-center rounded-full border border-[#29252B]/15 bg-white p-5 text-center shadow-[0_14px_34px_-16px_rgba(41,37,43,0.22)] transition-transform duration-200 hover:scale-[1.04] cursor-pointer"
                title="Tap to step to the next community pillar"
              >
                <span className="font-display text-xs font-bold tabular-nums text-[#B2477F]">
                  {activePillar.number} / 0{PILLARS.length}
                </span>
                <span className="font-display mt-1.5 text-sm font-bold leading-snug text-[#29252B]">
                  {activePillar.title}
                </span>
                <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#B2477F]">
                  <span>Tap for next</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>

          {/* Clean Pillar Detail & Interactive Selector */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-2xl border border-[#E65AA6]/40 bg-white p-7 shadow-[0_14px_34px_-22px_rgba(230,90,166,0.35)] transition-all duration-300">
              <h3 className="font-display text-2xl font-bold text-[#29252B]">
                {activePillar.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#29252B]/80">
                {activePillar.detail}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PILLARS.map((pillar, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => handleTouchNode(index)}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'border-[#29252B] bg-[#F4F16A]/75 font-semibold text-[#29252B]'
                        : 'border-[#29252B]/12 bg-white text-[#29252B]/80 hover:border-[#E65AA6] hover:bg-[#F7E5EF]/50'
                    }`}
                  >
                    <span className="font-display text-xs font-bold tabular-nums text-[#B2477F]">
                      {pillar.number}
                    </span>
                    <span className="leading-snug">{pillar.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
