import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#050505]/95'
            : 'border-b border-transparent bg-[#050505]/65'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="font-display text-base font-bold tracking-[0.14em] text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#C4B5FD] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A855F7]"
          >
            {PROFILE.shortBrand}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`relative py-1 text-xs font-medium tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A855F7] ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#A855F7] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton
              onClick={onOpenResume}
              className="hidden h-10 items-center justify-center rounded-lg border border-[#A855F7]/50 bg-[#A855F7]/12 px-5 text-xs font-semibold tracking-[0.12em] text-[#F5F3FF] whitespace-nowrap shrink-0 transition-colors hover:border-[#C4B5FD] hover:bg-[#A855F7] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A855F7] md:inline-flex"
            >
              Resume
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/12 bg-[#0D0D12] text-white transition-colors hover:border-[#A855F7]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A855F7] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#050505] px-6 py-5 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <span className="font-display text-base font-bold tracking-[0.14em] text-white">
              {PROFILE.shortBrand}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/12 bg-[#0D0D12] text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="mt-10 flex flex-col gap-2">
            {NAV_LINKS.map((item, index) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex min-h-[52px] items-baseline justify-between border-b border-white/[0.06] py-3 font-display text-2xl font-semibold tracking-tight text-zinc-100 transition-colors hover:text-[#C4B5FD]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-zinc-500">0{index + 1}</span>
              </a>
            ))}
          </nav>

          <div className="mt-auto space-y-4 border-t border-white/[0.08] pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex h-12 w-full items-center justify-center rounded-lg bg-[#A855F7] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#9333EA]"
            >
              View &amp; Download Resume
            </button>
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 hover:text-white"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 hover:text-white"
              >
                LinkedIn
              </a>
              <a href={`mailto:${PROFILE.email}`} className="py-2 hover:text-white">
                Email
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
