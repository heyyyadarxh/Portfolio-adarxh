import { PROFILE } from '../data/portfolio';

const FOCUS_PILLARS = [
  {
    index: '01',
    title: 'Software Engineering Fundamentals',
    description:
      'Building maintainable programs with Java, Python, C++, JavaScript, and relational databases (SQL & SQLite) anchored in clean object-oriented architecture.',
  },
  {
    index: '02',
    title: 'Applied AI & Computer Vision',
    description:
      'Translating deep learning models like EfficientNetB0, TensorFlow, Keras, and OpenCV pipelines into practical diagnostic tools that real people can use.',
  },
  {
    index: '03',
    title: 'Campus & Corporate Execution',
    description:
      'Pairing technical engineering with real-world coordination across 15+ campus placement drives at DAV University and corporate HR operations at Lumax Auto Technologies.',
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.07] bg-[#050505] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Statement */}
          <div className="reveal-block lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[#C4B5FD]">
              ABOUT ME
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl"
            >
              Turning technical curiosity into practical software.
            </h2>

            <p className="mt-7 text-base leading-[1.75] text-zinc-300">
              {PROFILE.summary}
            </p>

            {/* Clean Unboxed Metadata Strip (Zero-Pill Discipline) */}
            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-xs text-zinc-500">Education</dt>
                <dd className="mt-1.5 text-sm font-medium text-white">
                  BCA · DAV University
                </dd>
                <dd className="mt-0.5 font-mono text-xs text-zinc-400 tabular-nums">
                  {PROFILE.degreeYears}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-zinc-500">Focus Areas</dt>
                <dd className="mt-1.5 text-sm font-medium text-white">
                  Software Dev &amp; AI/ML
                </dd>
                <dd className="mt-0.5 text-xs text-zinc-400">
                  Python · Java · Web · Vision
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-zinc-500">Based In</dt>
                <dd className="mt-1.5 text-sm font-medium text-white">
                  Jalandhar, Punjab
                </dd>
                <dd className="mt-0.5 text-xs text-zinc-400">India</dd>
              </div>
            </dl>
          </div>

          {/* Right Editorial Craft Index */}
          <div className="reveal-block lg:col-span-6 lg:pl-6">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {FOCUS_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-7 first:pt-6 last:pb-6">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#A855F7] tabular-nums">
                      {pillar.index}.
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
