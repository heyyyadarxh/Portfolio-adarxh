import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-white/[0.07] bg-[#050505] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="reveal-block max-w-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-[#C4B5FD]">
            EXPERIENCE &amp; LEADERSHIP
          </p>
          <h2
            id="experience-heading"
            className="mt-3 font-display text-4xl font-bold tracking-[-0.025em] text-white sm:text-5xl"
          >
            Hands-on roles across industry and campus.
          </h2>
        </div>

        {/* Animated Timeline Spine */}
        <div className="experience-timeline relative mt-16 pl-7 sm:pl-12">
          {/* Base dim rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-white/10 sm:left-4"
          />
          {/* Scroll-driven electric purple progress line */}
          <div
            aria-hidden="true"
            className="timeline-progress absolute bottom-2 left-2.5 top-2 w-[2px] origin-top bg-gradient-to-b from-[#A855F7] via-[#C4B5FD] to-[#60A5FA] sm:left-[15.5px]"
          />

          <ol className="space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <li
                key={exp.id}
                className="reveal-block relative rounded-2xl border border-white/[0.08] bg-[#0B0B10] p-6 sm:p-8"
              >
                {/* Static geometric timeline node (no pulsing dot) */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-8 h-3 w-3 rounded-full border-2 border-[#C4B5FD] bg-[#050505] sm:-left-[39px]"
                />

                <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] pb-5 md:flex-row md:items-baseline">
                  <div>
                    <p className="font-mono text-xs text-[#C4B5FD]">
                      0{idx + 1} · {exp.organization}
                      {exp.location ? ` · ${exp.location}` : ''}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">
                      {exp.role}
                    </h3>
                  </div>
                  <p className="font-mono text-xs text-zinc-400 tabular-nums md:text-right">
                    {exp.period}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                  {exp.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-zinc-400 sm:grid-cols-2">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A855F7]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
