import { ArrowRight } from 'lucide-react';
import { COLLABORATE_CONTENT, type CollaborationOption } from '../data/websiteContent';
import { RevealSection } from './RevealSection';

interface CollaborateSectionProps {
  onSelectCollaboration: (subjectPreset: string) => void;
}

function getBoxClasses(tone: CollaborationOption['tone']) {
  switch (tone) {
    case 'pink':
      return {
        card: 'bg-[#E65AA6] text-[#29252B] border-[#29252B]/15',
        audience: 'text-[#29252B]/80',
        num: 'text-[#FFF9F2]',
        accentCircle: 'bg-[#F4F16A]/40',
        button: 'bg-[#29252B] text-[#FFF9F2] hover:bg-[#F4F16A] hover:text-[#29252B]',
      };
    case 'lemon':
      return {
        card: 'bg-[#F4F16A] text-[#29252B] border-[#29252B]/15',
        audience: 'text-[#29252B]/75',
        num: 'text-[#B2477F]',
        accentCircle: 'bg-[#E65AA6]/25',
        button: 'bg-[#29252B] text-[#FFF9F2] hover:bg-[#E65AA6] hover:text-[#29252B]',
      };
    case 'blush':
      return {
        card: 'bg-[#F7E5EF] text-[#29252B] border-[#E65AA6]/45',
        audience: 'text-[#B2477F]',
        num: 'text-[#B2477F]',
        accentCircle: 'bg-[#F4F16A]/65',
        button: 'bg-[#29252B] text-[#FFF9F2] hover:bg-[#E65AA6] hover:text-[#29252B]',
      };
  }
}

export function CollaborateSection({ onSelectCollaboration }: CollaborateSectionProps) {
  return (
    <RevealSection id="collaborate" className="bg-white py-20 lg:py-28 border-b border-[#29252B]/10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#B2477F] uppercase">
            {COLLABORATE_CONTENT.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-tight tracking-tight text-[#29252B] text-balance">
            {COLLABORATE_CONTENT.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {COLLABORATE_CONTENT.options.map((option, index) => {
            const styles = getBoxClasses(option.tone);
            return (
              <div
                key={option.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_42px_-20px_rgba(41,37,43,0.32)] ${styles.card}`}
              >
                {/* Animated corner orb motif */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full transition-transform duration-500 group-hover:scale-125 ${styles.accentCircle}`}
                />

                <div className="relative">
                  <div className={`flex items-center justify-between text-xs font-semibold ${styles.audience}`}>
                    <span>{option.audience}</span>
                    <span className={`font-display text-sm font-bold tabular-nums ${styles.num}`}>
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold leading-snug text-[#29252B]">
                    {option.prompt}
                  </h3>
                </div>

                <div className="relative mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectCollaboration(option.subjectPreset)}
                    className={`inline-flex min-h-11 w-full items-center justify-between rounded-xl px-5 py-3 text-sm font-semibold transition-colors duration-150 cursor-pointer ${styles.button}`}
                  >
                    <span className="whitespace-nowrap">{option.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
