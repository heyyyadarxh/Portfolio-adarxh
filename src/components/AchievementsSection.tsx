import { ACHIEVEMENTS, EDUCATION } from '../data/portfolio';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative border-t border-white/[0.07] bg-[#050505] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="reveal-block flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#C4B5FD]">
              RECOGNITION &amp; CREDENTIALS
            </p>
            <h2
              id="achievements-heading"
              className="mt-3 font-display text-4xl font-bold tracking-[-0.025em] text-white sm:text-5xl"
            >
              Achievements &amp; Education
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Verified competitive awards, internship recognition, campus leadership,
            and academic foundation.
          </p>
        </div>

        {/* Verified Achievements Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              className="reveal-block flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0B10] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4 font-mono text-xs text-zinc-400">
                  <span className="text-[#C4B5FD]">{item.index}.</span>
                  <span className="tabular-nums">{item.year}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-zinc-400">
                  {item.issuer}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Academic Education Strip */}
        <div className="reveal-block mt-14 border-t border-white/[0.08] pt-12">
          <p className="font-mono text-xs tracking-[0.2em] text-zinc-500">
            ACADEMIC BACKGROUND
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="rounded-xl border border-white/[0.07] bg-[#08080D] p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-xs text-[#C4B5FD] tabular-nums">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-300">{edu.institution}</p>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
