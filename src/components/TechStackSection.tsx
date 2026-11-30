import { useMemo, useState } from 'react';
import { TECH_STACK, type TechCategory } from '../data/portfolio';
import { TechSpheresScene } from './TechSpheresScene';

const CATEGORIES: { id: TechCategory; label: string }[] = [
  { id: 'all', label: 'All Stack' },
  { id: 'languages', label: 'Core Languages' },
  { id: 'web', label: 'Web Technologies' },
  { id: 'ai-tools', label: 'AI / ML & Tools' },
];

export function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('all');
  const [activeTechId, setActiveTechId] = useState<string>('python');

  const activeTech = useMemo(
    () => TECH_STACK.find((t) => t.id === activeTechId) ?? TECH_STACK[0],
    [activeTechId],
  );

  const visibleList = useMemo(
    () =>
      selectedCategory === 'all'
        ? TECH_STACK
        : TECH_STACK.filter((t) => t.category === selectedCategory),
    [selectedCategory],
  );

  const handleCategoryChange = (cat: TechCategory) => {
    setSelectedCategory(cat);
    if (cat !== 'all') {
      const firstMatch = TECH_STACK.find((t) => t.category === cat);
      if (firstMatch) setActiveTechId(firstMatch.id);
    }
  };

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#050505] py-24 sm:py-32"
    >
      {/* Subtle electric purple radial ambience behind sphere composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 45% at 55% 52%, rgba(168, 85, 247, 0.16) 0%, rgba(244, 114, 182, 0.05) 48%, rgba(5, 5, 5, 0) 76%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        {/* Header Row + Interactive Segmented Filter */}
        <div className="reveal-block flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#C4B5FD]">
              TECHNICAL TOOLKIT
            </p>
            <h2
              id="stack-heading"
              className="mt-3 font-display text-4xl font-bold tracking-[-0.025em] text-white sm:text-5xl lg:text-6xl"
            >
              MY TECH STACK
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technology stack"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0B0B10] p-1"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`h-9 rounded-md px-3.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A855F7] ${
                    active
                      ? 'bg-[#A855F7] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Floating Spheres Interactive Stage */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#08080C]/80">
          <TechSpheresScene
            items={TECH_STACK}
            selectedCategory={selectedCategory}
            activeTechId={activeTechId}
            onSelectTech={setActiveTechId}
          />
        </div>

        {/* Interactive Spotlight Detail + Accessible Technology Index */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-12">
          <div className="lg:col-span-5" aria-live="polite">
            <p className="font-mono text-xs text-zinc-500">
              Selected Sphere · Click any 3D sphere or label
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {activeTech.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#C4B5FD]">
              {activeTech.role}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {activeTech.usage}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap gap-x-5 gap-y-2.5">
              {visibleList.map((tech) => {
                const isSelected = tech.id === activeTech.id;
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => setActiveTechId(tech.id)}
                    className={`min-h-[36px] border-b-2 px-1 py-1 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A855F7] ${
                      isSelected
                        ? 'border-[#A855F7] text-white'
                        : 'border-transparent text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                    }`}
                  >
                    {tech.name}
                  </button>
                );
              })}
            </div>
            <p className="mt-5 font-mono text-xs text-zinc-500">
              Additional experience: C · C++ · Flask · Keras · OpenCV · SQLite · EfficientNetB0 · PHP · Jupyter Notebook
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
