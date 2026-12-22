import Reveal from './Reveal';
import { ABOUT_CARDS } from '../data/profile';
import portraitImg from '../assets/rishi-portrait.png';

function InfoCard({ item, number }) {
  return (
    <div className="group relative flex h-full min-h-[144px] flex-col justify-between border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[var(--accent-lime)] sm:h-[156px]">
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-full w-[3px] bg-[var(--border-color)] transition-colors group-hover:bg-[var(--accent-lime)]"
      />
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold tracking-widest text-[var(--accent-lime)] uppercase">
          {item.label}
        </span>
        <span className="font-mono text-[11px] text-[var(--muted-green)]">
          {number}
        </span>
      </div>
      <div>
        <p className="font-display text-base font-semibold leading-snug text-[var(--text-primary)] sm:text-lg">
          {item.value}
        </p>
        <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
          {item.sublabel}
        </p>
      </div>
    </div>
  );
}

export default function About() {
  const topCards = ABOUT_CARDS.slice(0, 2);
  const bottomCards = ABOUT_CARDS.slice(2, 4);

  return (
    <section
      id="about"
      className="border-b border-[var(--border-color)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Eyebrow */}
        <Reveal>
          <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-[var(--muted-green)] uppercase">
            <span className="text-[var(--accent-lime)]">01 //</span>
            <span>About Me</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading & Editorial Narrative */}
          <div className="lg:col-span-6">
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl leading-[1.02] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
                More than just
                <br />
                <span className="text-[var(--accent-lime)]">writing code.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                <p className="text-[var(--text-primary)]/95">
                  I&apos;m Rishi Kumar, currently pursuing a Master of Computer
                  Applications (MCA). I enjoy creating applications that combine clean
                  user experiences with efficient backend functionality.
                </p>
                <p>
                  My technical interests include full-stack development, backend
                  engineering, database management, and system architecture.
                </p>
                <p>
                  I work with technologies such as JavaScript, React, Node.js, Express,
                  MongoDB, and MySQL, while continuously strengthening my programming
                  fundamentals through Java, C++, and Data Structures and Algorithms.
                </p>
                <p>
                  I believe in learning by building practical projects, understanding how
                  systems work, and writing maintainable code.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Portrait + Equal-Sized Info Boxes */}
          <div className="space-y-4 lg:col-span-6">
            {/* Top Row: Compact Portrait on Left, 2 Info Cards on Right */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              {/* Portrait Card (Glow applied strictly to the image) */}
              <Reveal delay={0.1} className="sm:col-span-6">
                <div className="relative mx-auto w-full max-w-[260px] pr-2.5 pb-2.5 sm:h-[328px] sm:max-w-none">
                  {/* Offset Architectural Lime Frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 right-0 bottom-0 left-2.5 border border-[var(--accent-lime)]/35"
                  />

                  <figure className="group relative flex h-full flex-col justify-between border border-[var(--border-color)] bg-[var(--bg-secondary)] transition-colors hover:border-[var(--accent-lime)]">
                    {/* Top Technical Bar */}
                    <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-2 font-mono text-[10px]">
                      <span className="text-[var(--text-secondary)]">
                        ID // <span className="text-[var(--accent-lime)]">RK-01</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[var(--muted-green)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)]" />
                        PRAYAGRAJ, IN
                      </span>
                    </div>

                    {/* Portrait Viewport with Glow Strictly on the Image */}
                    <div className="relative aspect-[4/4.2] min-h-0 flex-1 overflow-hidden bg-[var(--bg-secondary)] sm:aspect-auto">
                      <div
                        aria-hidden="true"
                        className="bg-arch-dots absolute inset-0 opacity-65"
                      />

                      {/* Theme-Color Glow Behind the Image Silhouette */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[14%] left-1/2 h-[72%] w-[72%] -translate-x-1/2 rounded-full blur-xl transition-transform duration-500 group-hover:scale-110"
                        style={{
                          background:
                            'radial-gradient(circle, color-mix(in srgb, var(--accent-lime) 42%, transparent) 0%, transparent 70%)',
                        }}
                      />

                      <img
                        src={portraitImg}
                        alt="Portrait of Rishi Kumar, Full Stack Developer and MCA student"
                        loading="lazy"
                        className="relative z-10 h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        style={{
                          filter:
                            'drop-shadow(0 0 18px color-mix(in srgb, var(--accent-lime) 48%, transparent))',
                        }}
                      />

                      {/* Bottom Edge Scrim */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-12 bg-gradient-to-t from-[var(--bg-secondary)] via-[var(--bg-secondary)]/35 to-transparent"
                      />
                    </div>

                    {/* Compact Caption Strip */}
                    <figcaption className="relative z-20 flex shrink-0 items-center justify-between border-t border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-2.5">
                      <div>
                        <span className="block font-display text-xs font-bold tracking-tight text-[var(--text-primary)]">
                          RISHI KUMAR
                        </span>
                        <span className="block font-mono text-[10px] text-[var(--text-secondary)]">
                          MCA · Full Stack &amp; Backend
                        </span>
                      </div>
                      <span className="border border-[var(--accent-lime)]/45 bg-[var(--accent-lime)]/10 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-[var(--accent-lime)] uppercase">
                        Active
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </Reveal>

              {/* 2 Stacked Info Cards Matching Exact Height */}
              <div className="flex flex-col gap-4 sm:col-span-6">
                {topCards.map((item, idx) => (
                  <Reveal key={item.label} delay={0.08 * (idx + 1)}>
                    <InfoCard item={item} number={`0${idx + 1}`} />
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Bottom Row: 2 Info Cards with Identical Width & Height */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {bottomCards.map((item, idx) => (
                <Reveal key={item.label} delay={0.08 * (idx + 3)}>
                  <InfoCard item={item} number={`0${idx + 3}`} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
