import { GraduationCap } from 'lucide-react';
import Reveal from './Reveal';
import { JOURNEY_MILESTONES } from '../data/profile';

export default function Journey() {
  return (
    <section
      id="journey"
      className="border-b border-[var(--border-color)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Reveal>
                <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-[var(--muted-green)] uppercase">
                  <span className="text-[var(--accent-lime)]">05 //</span>
                  <span>Education &amp; Journey</span>
                </div>
                <h2 className="font-display text-4xl leading-[1.02] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  The journey{' '}
                  <span className="text-[var(--accent-lime)]">so far.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--accent-lime)]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] tracking-widest text-[var(--muted-green)] uppercase">
                        Current Degree
                      </span>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        Master of Computer Applications (MCA)
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Currently pursuing postgraduate studies with an interest in software
                    development, database systems, and computer applications.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-7">
            <div className="relative space-y-8 border-l border-[var(--border-color)] pl-6 sm:pl-9">
              {JOURNEY_MILESTONES.map((step, idx) => (
                <Reveal key={step.phase} delay={0.08 * idx}>
                  <div className="group relative border border-[var(--border-color)] bg-[var(--bg-secondary)]/60 p-6 transition-colors hover:border-[var(--accent-lime)]">
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className="absolute top-7 -left-[31px] flex h-3 w-3 items-center justify-center rounded-full border border-[var(--accent-lime)] bg-[var(--bg-primary)] sm:-left-[43px]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)]" />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-lime)] uppercase">
                        {step.phase} // {step.category}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--muted-green)]">
                        {step.meta}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                      {step.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {step.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {step.highlights.map((item) => (
                        <span
                          key={item}
                          className="border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
