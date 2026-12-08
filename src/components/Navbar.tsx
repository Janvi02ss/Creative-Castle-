import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import logoOriginal from '../assets/creative-castle-logo-original.webp';
import { NAVIGATION_LINKS } from '../data/websiteContent';

interface NavbarProps {
  onNavigateContact: (presetSubject?: string) => void;
}

export function Navbar({ onNavigateContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#FFF9F2]/95 backdrop-blur-md border-b border-[#E65AA6]/25 shadow-[0_6px_24px_-18px_rgba(41,37,43,0.25)]'
          : 'bg-[#FFF9F2] border-b border-[#29252B]/10'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Clean, bigger circular C emblem with zero clipped bottom text + CREATIVE CASTLE */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group flex items-center gap-3 whitespace-nowrap shrink-0"
        >
          <span className="relative inline-block h-12 w-12 shrink-0 overflow-hidden rounded-full transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <img
              src={logoOriginal}
              alt="Creative Castle C emblem"
              className="absolute -left-[36.5%] -top-[8%] w-[166%] max-w-none"
            />
          </span>
          <span className="font-wordmark text-[26px] font-extrabold tracking-[0.04em] uppercase text-[#E65AA6] group-hover:text-[#B2477F] transition-colors">
            CREATIVE CASTLE
          </span>
        </a>

        {/* Zone 2: Animated single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAVIGATION_LINKS.map((link, index) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              style={{ animationDelay: `${index * 65}ms` }}
              className="animate-nav-item relative py-1 text-sm font-medium text-[#29252B]/80 hover:text-[#29252B] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#E65AA6] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA on desktop + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateContact()}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#29252B] px-4 py-2.5 text-xs font-semibold text-[#FFF9F2] hover:bg-[#B2477F] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Let&apos;s collaborate
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#29252B]/15 bg-white p-2 text-[#29252B] hover:border-[#29252B]/35 transition-colors min-h-11 min-w-11 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#29252B]/10 bg-[#FFF9F2] px-6 py-5"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href="#home"
                onClick={handleLinkClick}
                className="flex min-h-11 items-center text-base font-medium text-[#29252B] hover:text-[#B2477F] transition-colors"
              >
                Home
              </a>
            </li>
            {NAVIGATION_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={handleLinkClick}
                  className="flex min-h-11 items-center text-base font-medium text-[#29252B] hover:text-[#B2477F] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-[#29252B]/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateContact();
              }}
              className="w-full min-h-11 rounded-lg bg-[#29252B] px-5 py-2.5 text-sm font-semibold text-[#FFF9F2] hover:bg-[#B2477F] transition-colors cursor-pointer"
            >
              Let&apos;s collaborate
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
