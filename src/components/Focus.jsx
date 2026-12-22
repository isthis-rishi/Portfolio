import { Cpu, Layers, Server } from 'lucide-react';
import Reveal from './Reveal';
import { DEVELOPMENT_FOCUS } from '../data/profile';

const FOCUS_ICONS = {
  Layers,
  Server,
  Cpu,
};

export default function Focus() {
  return (
    <section className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-[var(--muted-green)] uppercase">
            <span className="text-[var(--accent-lime)]">04 //</span>
            <span>Development Approach</span>
          </div>
          <h2 className="font-display text-4xl leading-[1.02] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            What I love{' '}
            <span className="text-[var(--accent-lime)]">building.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {DEVELOPMENT_FOCUS.map((item, idx) => {
            const Icon = FOCUS_ICONS[item.icon] || Layers;
            return (
              <Reveal key={item.number} delay={0.08 * idx}>
                <article className="group relative flex h-full flex-col justify-between border border-[var(--border-color)] bg-[var(--bg-primary)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-lime)]">
                  <div>
                    <div className="mb-8 flex items-start justify-between">
                      <span className="font-display text-5xl leading-none font-bold text-[var(--accent-lime)]/90 transition-transform duration-300 group-hover:scale-105">
                        {item.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent-lime)] group-hover:text-[var(--accent-lime)]">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-[var(--muted-green)] transition-colors group-hover:text-[var(--text-primary)]"
                      >
                        #{tag.replace(/\s+/g, '')}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
