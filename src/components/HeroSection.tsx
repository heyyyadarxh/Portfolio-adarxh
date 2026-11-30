import { ArrowDownRight, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroScene } from './HeroScene';
import { MagneticButton } from './MagneticButton';
import { CircularContactStamp } from './SocialRail';

export function HeroSection() {
  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050505] pt-20 pb-10 sm:pb-12"
    >
      {/* Atmospheric Electric Purple & Subtle Blue Studio Glow behind 3D subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 42% at 50% 45%, rgba(168, 85, 247, 0.24) 0%, rgba(59, 130, 246, 0.08) 46%, rgba(5, 5, 5, 0) 76%)',
        }}
      />

      {/* Full-bleed Three.js 3D Stylized Developer Figure + Dark Abstract Ribbons */}
      <HeroScene />

      {/* Subtle bottom vignette so bottom-left editorial display headline has guaranteed WCAG contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
      />

      {/* Semantic Foreground Framing */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-16">
        {/* Top Split Identity Flanking the Central 3D Figure */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 md:mt-16 md:grid-cols-12">
          <div className="hero-animate md:col-span-4 lg:pl-8">
            <p className="text-sm font-medium tracking-[0.04em] text-[#C4B5FD]">
              Hello, I&apos;m
            </p>
            <p className="mt-1.5 font-display text-2xl font-bold tracking-[0.04em] text-white sm:text-3xl">
              {PROFILE.name.toUpperCase()}
            </p>
            <p className="mt-2 font-mono text-xs text-zinc-400">
              {PROFILE.university} · BCA
            </p>
          </div>

          {/* Unobstructed 3D Center Stage Spacer */}
          <div className="hidden md:col-span-4 md:block" aria-hidden="true" />

          {/* Right Identity Framing */}
          <div className="hero-animate md:col-span-4 md:text-right">
            <p className="text-sm font-medium tracking-[0.04em] text-[#C4B5FD]">
              Aspiring
            </p>
            <p className="mt-1 font-display text-xl font-bold tracking-[0.04em] text-white sm:text-2xl">
              {PROFILE.identityLeft.toUpperCase()}
            </p>
            <p className="font-display text-base font-medium tracking-[0.08em] text-zinc-300 sm:text-lg">
              {PROFILE.identityRight.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Bottom Editorial Display Headline + Actions */}
        <div className="mt-auto flex flex-col justify-between gap-8 pt-44 sm:pt-48 md:flex-row md:items-end lg:pl-8">
          <div className="hero-animate max-w-2xl">
            <h1 className="font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem]">
              BUILDING IDEAS
              <br />
              <span className="text-[#C4B5FD]">INTO REALITY.</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">
              BCA student at DAV University crafting reliable software, applied AI/ML
              tools, and interactive web experiences.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => scrollTo('work')}
                className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-[#A855F7] px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#9333EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4B5FD]"
              >
                <span>Explore Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex h-12 items-center rounded-lg border border-white/14 bg-[#0D0D12]/90 px-5 font-mono text-xs text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#A855F7]/70 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A855F7]"
              >
                {PROFILE.email}
              </a>

              {/* Mobile Social Icons (since vertical rail is desktop-only) */}
              <div className="flex items-center gap-2 lg:hidden">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/12 bg-[#0D0D12] text-zinc-300 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/12 bg-[#0D0D12] text-zinc-300 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-animate hidden shrink-0 md:block">
            <CircularContactStamp onClick={() => scrollTo('contact')} />
          </div>
        </div>
      </div>
    </section>
  );
}
