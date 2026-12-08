import { ArrowUpRight } from 'lucide-react';
import { SERVICES_CONTENT, type ServiceId, type ServiceItem } from '../data/websiteContent';
import { RevealSection } from './RevealSection';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

function AnimatedServiceGlyph({ id }: { id: ServiceId }) {
  const sharedProps = {
    className: 'h-9 w-9 text-[#29252B]',
    viewBox: '0 0 36 36',
    fill: 'none',
    'aria-hidden': true,
  } as const;

  switch (id) {
    case 'logo-design':
      return (
        <svg {...sharedProps}>
          <circle cx="18" cy="18" r="13" fill="#FFF9F2" stroke="#29252B" strokeWidth="1.5" />
          <g className="animate-spin-slow">
            <path d="M18 8L23 18L18 28L13 18L18 8Z" fill="#F4F16A" stroke="#29252B" strokeWidth="1.5" />
            <circle cx="18" cy="18" r="2.2" fill="#E65AA6" />
          </g>
        </svg>
      );
    case 'brand-identity':
      return (
        <svg {...sharedProps}>
          <rect x="6" y="7" width="15" height="20" rx="2.5" fill="#FFF9F2" stroke="#29252B" strokeWidth="1.5" />
          <g className="animate-card-tilt-shift">
            <rect x="14" y="9" width="15" height="20" rx="2.5" fill="#F7E5EF" stroke="#29252B" strokeWidth="1.5" />
            <circle cx="21.5" cy="16" r="3" fill="#E65AA6" />
          </g>
        </svg>
      );
    case 'ui-ux-design':
      return (
        <svg {...sharedProps}>
          <rect x="4" y="6" width="28" height="24" rx="3.5" fill="#FFF9F2" stroke="#29252B" strokeWidth="1.5" />
          <line x1="4" y1="13" x2="32" y2="13" stroke="#29252B" strokeWidth="1.5" />
          <rect x="8" y="17" width="8" height="8" rx="1.5" fill="#F4F16A" stroke="#29252B" strokeWidth="1.3" />
          <g className="animate-ui-slide">
            <line x1="19" y1="19" x2="27" y2="19" stroke="#E65AA6" strokeWidth="2" strokeLinecap="round" />
            <line x1="19" y1="23.5" x2="25" y2="23.5" stroke="#29252B" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'website-design':
      return (
        <svg {...sharedProps}>
          <rect x="4" y="6" width="28" height="24" rx="3.5" fill="#FFF9F2" stroke="#29252B" strokeWidth="1.5" />
          <circle cx="9" cy="10.5" r="1.4" fill="#E65AA6" />
          <circle cx="13.5" cy="10.5" r="1.4" fill="#F4F16A" stroke="#29252B" strokeWidth="0.8" />
          <g className="animate-float-bob">
            <rect x="8" y="15" width="20" height="5" rx="1.5" fill="#F7E5EF" stroke="#29252B" strokeWidth="1.2" />
            <path d="M9 24.5H24" stroke="#29252B" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'social-media':
      return (
        <svg {...sharedProps}>
          <rect x="5" y="5" width="16" height="16" rx="3.5" fill="#E65AA6" fillOpacity="0.28" stroke="#29252B" strokeWidth="1.5" />
          <g className="animate-float-bob">
            <rect x="14" y="14" width="17" height="17" rx="3.5" fill="#FFFFFF" stroke="#29252B" strokeWidth="1.5" />
            <circle cx="22.5" cy="22.5" r="3.5" fill="#E65AA6" />
          </g>
        </svg>
      );
    case 'print-design':
      return (
        <svg {...sharedProps}>
          <path d="M8 6H23L28 11V30H8V6Z" fill="#FFF9F2" stroke="#29252B" strokeWidth="1.5" />
          <path d="M23 6V11H28" stroke="#29252B" strokeWidth="1.5" />
          <g className="animate-card-tilt-shift">
            <rect x="12" y="15" width="12" height="9" rx="1.5" fill="#F4F16A" stroke="#29252B" strokeWidth="1.3" />
          </g>
        </svg>
      );
  }
}

function getCardThemeClasses(theme: ServiceItem['cardTheme']) {
  switch (theme) {
    case 'pink-soft':
      return 'bg-[#F7E5EF] border-[#E65AA6]/50 hover:border-[#29252B]';
    case 'lemon':
      return 'bg-[#F4F16A] border-[#29252B]/20 hover:border-[#E65AA6]';
    case 'cream-pink':
      return 'bg-[#FFF9F2] border-[#E65AA6]/60 hover:bg-[#F7E5EF]/80';
    case 'pink-lemon':
      return 'bg-gradient-to-br from-[#F7E5EF] via-[#FFF9F2] to-[#F4F16A]/75 border-[#29252B]/18 hover:border-[#E65AA6]';
    case 'lemon-soft':
      return 'bg-[#F4F16A]/60 border-[#29252B]/20 hover:bg-[#F4F16A]';
    case 'pink-bold':
      return 'bg-[#E65AA6]/28 border-[#E65AA6]/65 hover:border-[#29252B]';
  }
}

const ARCH_OFFSETS = [
  'lg:translate-y-[84px] lg:-rotate-6',
  'lg:translate-y-[32px] lg:-rotate-3',
  'lg:translate-y-0 lg:-rotate-1',
  'lg:translate-y-0 lg:rotate-1',
  'lg:translate-y-[32px] lg:rotate-3',
  'lg:translate-y-[84px] lg:rotate-6',
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <RevealSection id="services" className="relative bg-[#FFF9F2] py-16 lg:py-24 border-b border-[#29252B]/10 overflow-hidden">
      {/* Ambient pink/yellow border aura */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-ambient-drift absolute -top-20 left-1/4 h-96 w-96 rounded-full bg-[#E65AA6]/22 blur-3xl" />
        <div className="animate-ambient-drift-reverse absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-[#F4F16A]/45 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Framed Studio Board with animated wave background */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#29252B]/12 bg-white/95 px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:pt-14 lg:pb-0 shadow-[0_24px_64px_-24px_rgba(230,90,166,0.28)]">
          {/* Animated flowing wave background inside the container */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <svg
              viewBox="0 0 1200 620"
              fill="none"
              preserveAspectRatio="none"
              className="animate-wave-sway h-full w-[108%] opacity-75"
            >
              <path
                d="M-50 420C160 220 340 500 590 300C830 110 1010 410 1250 220"
                stroke="#F7E5EF"
                strokeWidth="120"
                strokeLinecap="round"
              />
              <path
                d="M-40 490C220 330 410 560 680 390C910 245 1080 480 1260 350"
                stroke="#F4F16A"
                strokeOpacity="0.28"
                strokeWidth="44"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Arched Fan of 6 Colored & Animated Service Cards */}
          <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3.5 lg:pb-10">
            {SERVICES_CONTENT.items.map((service, index) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.name)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left shadow-[0_12px_28px_-18px_rgba(41,37,43,0.25)] transition-all duration-200 hover:z-20 hover:translate-y-0 hover:rotate-0 hover:scale-[1.04] cursor-pointer ${getCardThemeClasses(
                  service.cardTheme,
                )} ${ARCH_OFFSETS[index] ?? ''}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#29252B]/15 bg-white/90">
                      <AnimatedServiceGlyph id={service.id} />
                    </div>
                    <span className="font-display text-xs font-bold tabular-nums text-[#29252B]/65">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-base font-bold leading-snug text-[#29252B]">
                    {service.name}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#29252B]/80">
                    {service.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1 text-[11px] font-bold text-[#29252B] group-hover:text-[#B2477F] transition-colors">
                  <span>Inquire</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Animated Semi-Circular Tick-Mark Dome Arch housing the centered heading */}
          <div className="relative z-10 mt-10 lg:mt-8 flex flex-col items-center justify-end text-center">
            <div className="relative w-full max-w-2xl pt-12 pb-12 sm:pt-16 sm:pb-14 px-6">
              <svg
                viewBox="0 0 640 320"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* Soft breathing dome fill */}
                <path
                  d="M28 310 A292 292 0 0 1 612 310"
                  fill="#FFF9F2"
                  fillOpacity="0.94"
                  className="animate-arch-pulse"
                />

                {/* Marching tick-mark outer arc */}
                <path
                  id="services-outer-arch"
                  d="M28 310 A292 292 0 0 1 612 310"
                  stroke="#E65AA6"
                  strokeOpacity="0.45"
                  strokeWidth="12"
                  strokeDasharray="2 10"
                  className="animate-arch-dash"
                />

                {/* Inner warm lemon & pink accent arcs */}
                <path
                  d="M48 310 A272 272 0 0 1 592 310"
                  stroke="#F4F16A"
                  strokeOpacity="0.85"
                  strokeWidth="3"
                  className="animate-arch-pulse"
                />
                <path
                  d="M66 310 A254 254 0 0 1 574 310"
                  stroke="#29252B"
                  strokeOpacity="0.16"
                  strokeWidth="1.5"
                  strokeDasharray="8 8"
                  className="animate-arch-dash"
                />

                {/* Gliding orbital spark moving smoothly along the arch */}
                <circle r="5" fill="#E65AA6" stroke="#29252B" strokeWidth="1.5">
                  <animateMotion
                    dur="9s"
                    repeatCount="indefinite"
                    path="M28 310 A292 292 0 0 1 612 310"
                  />
                </circle>
              </svg>

              <div className="relative z-10 mx-auto max-w-lg pt-4">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#B2477F] uppercase">
                  {SERVICES_CONTENT.eyebrow}
                </p>
                <h2 className="font-display mt-2.5 text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-tight tracking-tight text-[#29252B] text-balance">
                  {SERVICES_CONTENT.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#29252B]/80">
                  {SERVICES_CONTENT.intro}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
