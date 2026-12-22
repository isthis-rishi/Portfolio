import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';
import { PROFILE } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-[var(--border-color)] py-24 sm:py-32"
    >
      {/* Subtle geometric lime circle accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full border border-[var(--accent-lime)]/25 bg-[var(--accent-lime)]/5"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-[var(--muted-green)] uppercase">
            <span className="text-[var(--accent-lime)]">07 //</span>
            <span>Contact</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          {/* Left Typographic CTA */}
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
                Let&apos;s create
                <br />
                something{' '}
                <span className="text-[var(--accent-lime)]">worth building.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                I&apos;m always interested in connecting with developers, exploring
                software engineering opportunities, and building meaningful technology.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2.5 bg-[var(--accent-lime)] px-7 py-4 font-mono text-xs font-semibold tracking-wider text-[var(--accent-lime-contrast)] uppercase transition-transform hover:-translate-y-0.5"
                  >
                    Let&apos;s Talk ↗
                  </a>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-2 border border-[var(--border-color)] bg-[var(--bg-secondary)] px-6 py-4 font-mono text-xs font-medium tracking-wider text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)]"
                  >
                    <Download className="h-4 w-4" />
                    Resume
                  </a>
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          {/* Right Contact Channels */}
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="space-y-3 border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
                <div className="border-b border-[var(--border-color)] pb-3 font-mono text-[11px] tracking-widest text-[var(--muted-green)] uppercase">
                  Direct Channels
                </div>

                {/* Email Row with Copy */}
                <div className="flex items-center justify-between gap-3 border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-widest text-[var(--accent-lime)] uppercase">
                      Email
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block truncate font-mono text-xs text-[var(--text-primary)] hover:text-[var(--accent-lime)] sm:text-sm"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent-lime)]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* GitHub */}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-[var(--border-color)] bg-[var(--bg-primary)] p-4 transition-colors hover:border-[var(--accent-lime)]"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-lime)]" />
                    <div>
                      <span className="block font-mono text-[10px] tracking-widest text-[var(--muted-green)] uppercase">
                        GitHub
                      </span>
                      <span className="font-mono text-xs text-[var(--text-primary)]">
                        Explore Repositories
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--muted-green)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-lime)]" />
                </a>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-[var(--border-color)] bg-[var(--bg-primary)] p-4 transition-colors hover:border-[var(--accent-lime)]"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-lime)]" />
                    <div>
                      <span className="block font-mono text-[10px] tracking-widest text-[var(--muted-green)] uppercase">
                        LinkedIn
                      </span>
                      <span className="font-mono text-xs text-[var(--text-primary)]">
                        Professional Network
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--muted-green)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-lime)]" />
                </a>

                {/* Direct Mail Link */}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center justify-between border border-[var(--border-color)] bg-[var(--bg-primary)] p-4 transition-colors hover:border-[var(--accent-lime)]"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-lime)]" />
                    <div>
                      <span className="block font-mono text-[10px] tracking-widest text-[var(--muted-green)] uppercase">
                        Direct Mail
                      </span>
                      <span className="font-mono text-xs text-[var(--text-primary)]">
                        Open Email Client
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--muted-green)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-lime)]" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
