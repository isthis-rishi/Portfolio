import { Compass, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import { LEARNING_ITEMS } from '../data/profile';

export default function Learning() {
  return (
    <section className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-[var(--muted-green)] uppercase">
              <span className="text-[var(--accent-lime)]">06 //</span>
              <span>Currently Learning</span>
            </div>
            <h2 className="font-display text-4xl leading-[1.02] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Curiosity never{' '}
              <span className="text-[var(--accent-lime)]">stops.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-2 border border-[var(--accent-lime)]/40 bg-[var(--bg-primary)] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)]">
              <Compass className="h-4 w-4 text-[var(--accent-lime)]" />
              <span>Active Study Queue — Distinct from Core Production Stack</span>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {LEARNING_ITEMS.map((item, idx) => (
            <Reveal key={item.index} delay={0.06 * idx}>
              <div className="group flex h-full flex-col justify-between border border-dashed border-[var(--border-color)] bg-[var(--bg-primary)] p-6 transition-all duration-200 hover:border-solid hover:border-[var(--accent-lime)]">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[var(--accent-lime)]">
                      {item.index} // EXPLORING
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-[var(--muted-green)] transition-colors group-hover:text-[var(--accent-lime)]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {item.topic}
                  </h3>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.note}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-color)] pt-3 font-mono text-[10px] tracking-widest text-[var(--muted-green)] uppercase">
                  <span>Track: {item.track}</span>
                  <span className="text-[var(--accent-lime)]">In Progress</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
