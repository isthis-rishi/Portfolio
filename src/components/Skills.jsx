import { useState } from 'react';
import {
  Code2,
  Database,
  GitBranch,
  Layout,
  ServerCog,
  Wrench,
} from 'lucide-react';
import Reveal from './Reveal';
import { SKILL_CATEGORIES } from '../data/skills';

const ICON_MAP = {
  Code2,
  Layout,
  ServerCog,
  Database,
  GitBranch,
  Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-[var(--muted-green)] uppercase">
              <span className="text-[var(--accent-lime)]">02 //</span>
              <span>Technical Skills</span>
            </div>
            <h2 className="font-display text-4xl leading-[1.02] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              My tech{' '}
              <span className="text-[var(--accent-lime)]">playground.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
              Languages, frameworks, databases, and computer science foundations I build
              with — organized by engineering layer.
            </p>
          </Reveal>
        </div>

        {/* Asymmetrical Skill Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            const isWide = idx === 4; // Core Concepts spans wider
            const spanClass = isWide
              ? 'md:col-span-8'
              : idx === 5
                ? 'md:col-span-4'
                : idx === 0 || idx === 3
                  ? 'md:col-span-6'
                  : 'md:col-span-6';

            const isHighlighted = activeCategory === category.number;

            return (
              <Reveal
                key={category.number}
                delay={0.05 * idx}
                className={spanClass}
              >
                <div
                  onMouseEnter={() => setActiveCategory(category.number)}
                  onMouseLeave={() => setActiveCategory(null)}
                  className={`group relative flex h-full flex-col justify-between border p-6 transition-all duration-300 sm:p-7 ${
                    isHighlighted
                      ? 'border-[var(--accent-lime)] bg-[var(--bg-card)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-primary)] hover:border-[var(--accent-lime)]'
                  }`}
                >
                  <div>
                    {/* Top Row: Category Number + Monochrome Icon */}
                    <div className="mb-5 flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold text-[var(--accent-lime)]">
                        {category.number}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent-lime)] group-hover:text-[var(--accent-lime)]">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="font-display text-lg font-bold tracking-wide text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skill Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mr-2 h-1.5 w-1.5 rounded-full bg-[var(--muted-green)] transition-colors group-hover:bg-[var(--accent-lime)]"
                        />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
