import { useState, type PointerEvent } from 'react';
import { ArrowUpRight, Github, Layers, Play } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

const CARD_AMBIENT_THEMES: Record<
  string,
  {
    ambientBg: string;
    hoverRing: string;
    hoverShadow: string;
    spotlightRgba: string;
  }
> = {
  phishguard: {
    ambientBg:
      'radial-gradient(circle at 50% 42%, rgba(168, 85, 247, 0.52) 0%, rgba(59, 130, 246, 0.34) 48%, rgba(5, 5, 5, 0) 76%)',
    hoverRing: 'hover:border-[#C084FC]/85',
    hoverShadow: 'hover:shadow-[0_28px_72px_-16px_rgba(168,85,247,0.52)]',
    spotlightRgba: 'rgba(168, 85, 247, 0.16)',
  },
  phytoscope: {
    ambientBg:
      'radial-gradient(circle at 50% 42%, rgba(168, 85, 247, 0.48) 0%, rgba(96, 165, 250, 0.34) 48%, rgba(5, 5, 5, 0) 76%)',
    hoverRing: 'hover:border-[#A78BFA]/85',
    hoverShadow: 'hover:shadow-[0_28px_72px_-16px_rgba(139,92,246,0.52)]',
    spotlightRgba: 'rgba(196, 181, 253, 0.16)',
  },
  hoodcam: {
    ambientBg:
      'radial-gradient(circle at 50% 42%, rgba(168, 85, 247, 0.48) 0%, rgba(244, 114, 182, 0.36) 48%, rgba(5, 5, 5, 0) 76%)',
    hoverRing: 'hover:border-[#F472B6]/80',
    hoverShadow: 'hover:shadow-[0_28px_72px_-16px_rgba(244,114,182,0.44)]',
    spotlightRgba: 'rgba(244, 114, 182, 0.15)',
  },
};

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [spotlights, setSpotlights] = useState<Record<string, { x: number; y: number }>>({});

  const handleCardPointerMove = (id: string, e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlights((prev) => ({ ...prev, [id]: { x, y } }));
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#050505] py-24 sm:py-32"
    >
      {/* Subtle section-wide atmospheric purple/blue backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 42% at 50% 58%, rgba(168, 85, 247, 0.11) 0%, rgba(59, 130, 246, 0.05) 50%, rgba(5, 5, 5, 0) 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="reveal-block flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#C4B5FD]">
              SELECTED WORK
            </p>
            <h2
              id="work-heading"
              className="mt-3 font-display text-4xl font-bold tracking-[-0.025em] text-white sm:text-5xl lg:text-6xl"
            >
              Projects built for real problems.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Explore interactive in-page demos for PhishGuard and PhytoScope AI, or
            inspect the roadmap for HoodCam.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-9 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const imgFailed = failedImages[project.id];
            const theme = CARD_AMBIENT_THEMES[project.id] ?? CARD_AMBIENT_THEMES.phishguard;
            const spot = spotlights[project.id] ?? { x: 50, y: 20 };

            return (
              <div
                key={project.id}
                className="reveal-block project-float group relative flex flex-col"
                style={{ animationDelay: `${idx * 0.9}s` }}
              >
                {/* Theme-Matched Ambient Backlight Behind Each Floating Card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 -z-10 rounded-[28px] opacity-45 blur-2xl transition-all duration-300 ease-out group-hover:-inset-5 group-hover:scale-105 group-hover:opacity-95"
                  style={{ background: theme.ambientBg }}
                />

                {/* Soft Grounded Levitation Shadow Beneath Card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 -bottom-5 -z-10 h-6 rounded-full bg-[#A855F7]/25 blur-xl transition-all duration-300 group-hover:inset-x-4 group-hover:-bottom-7 group-hover:bg-[#A855F7]/45"
                />

                <article
                  onPointerMove={(e) => handleCardPointerMove(project.id, e)}
                  className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0B0B11] shadow-[0_18px_42px_-18px_rgba(0,0,0,0.95)] transition-all duration-300 ease-out will-change-transform group-hover:-translate-y-4 group-hover:scale-[1.035] ${theme.hoverRing} ${theme.hoverShadow}`}
                >
                  {/* Dynamic Mouse-Tracking Luminous Surface Highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle 240px at ${spot.x}% ${spot.y}%, ${theme.spotlightRgba}, transparent 70%)`,
                    }}
                  />

                  {/* Subtle Top Specular Edge Highlight on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#C4B5FD]/80 to-transparent opacity-30 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* 4:3 Media Preview with Zero-Broken-Image Fallback */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#09090E]">
                    {!imgFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.2),#09090E)] p-6 text-center">
                        <Layers className="h-8 w-8 text-[#C4B5FD]" />
                        <span className="mt-3 font-display text-lg font-semibold text-white">
                          {project.title}
                        </span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B11] via-transparent to-transparent opacity-75"
                    />
                  </div>

                  {/* Editorial Card Content (Zero Pill Enclosures) */}
                  <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-zinc-400 transition-colors group-hover:text-[#D8B4FE]">
                      <span>
                        {project.index} · {project.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-white transition-colors group-hover:text-[#F5F3FF]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#C4B5FD]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-zinc-400 transition-colors group-hover:text-zinc-300">
                      {project.description}
                    </p>

                    {/* Clean Unboxed Tech Stack Line */}
                    <p className="mt-5 border-t border-white/[0.08] pt-4 font-mono text-xs leading-relaxed text-zinc-400">
                      {project.stack.join(' · ')}
                    </p>

                    {/* Action Controls */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                      <MagneticButton
                        onClick={() => onInspectProject(project)}
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#A855F7] px-4 text-xs font-semibold tracking-wide text-white whitespace-nowrap transition-all duration-200 hover:bg-[#9333EA] group-hover:shadow-[0_0_24px_rgba(168,85,247,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4B5FD]"
                      >
                        {project.hasLiveDemo ? (
                          <>
                            <Play className="h-3.5 w-3.5" />
                            <span>Live Demo</span>
                          </>
                        ) : (
                          <>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                            <span>View Blueprint</span>
                          </>
                        )}
                      </MagneticButton>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/14 bg-[#12121A] px-4 text-xs font-medium text-zinc-200 whitespace-nowrap transition-colors hover:border-[#A855F7]/75 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A855F7]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
