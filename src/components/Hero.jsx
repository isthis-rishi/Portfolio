import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import MagneticButton from './MagneticButton';
import { PROFILE } from '../data/profile';

const TERMINAL_RESPONSES = {
  whoami: [
    'rishi_kumar // MCA Student & Aspiring Full Stack Developer',
    'location: Prayagraj, Uttar Pradesh, India',
    'status: Open to Full Stack & SDE Internships',
  ],
  stack: [
    'languages : Java, JavaScript, C, C++',
    'frontend  : React.js, HTML5, CSS3, Bootstrap',
    'backend   : Node.js, Express.js, REST APIs, JWT',
    'databases : MongoDB, MySQL, Mongoose',
  ],
  focus: [
    '01. Backend Engineering & API Architecture',
    '02. Relational & Document Database Systems',
    '03. DSA & Software Engineering Fundamentals',
  ],
  projects: [
    '[01] Suraksha Kumbh — Crisis Management (Live Demo)',
    '[02] FPMIS — Forensic Post-Mortem System (Live Demo)',
    '[03] HealthLink — AI Healthcare Platform (GitHub)',
    '[04] RBLA — Role-Based Learning Application',
  ],
  help: [
    'Available commands: whoami, stack, focus, projects, clear',
  ],
};

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const [history, setHistory] = useState([
    { cmd: 'whoami', output: TERMINAL_RESPONSES.whoami },
  ]);
  const [inputCmd, setInputCmd] = useState('');

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    const output = TERMINAL_RESPONSES[cmd] || [
      `command not found: ${cmd}. Type "help" for available commands.`,
    ];
    setHistory((prev) => [...prev.slice(-3), { cmd, output }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(inputCmd);
    setInputCmd('');
  };

  const headingMotion = (delay) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-color)] pt-10 pb-20 sm:pt-16 sm:pb-28"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="bg-arch-dots pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Greeting label + status pulse */}
            <motion.div
              {...headingMotion(0.05)}
              className="mb-6 inline-flex items-center gap-3 border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-lime)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-lime)]" />
              </span>
              <span className="font-mono text-xs font-medium tracking-widest text-[var(--text-secondary)]">
                {PROFILE.greeting}
              </span>
            </motion.div>

            {/* Oversized Typographic Headline */}
            <motion.h1
              {...headingMotion(0.12)}
              className="font-display text-[clamp(2.75rem,7.2vw,5.5rem)] leading-[0.94] font-bold tracking-[-0.03em] text-[var(--text-primary)] uppercase"
            >
              <span className="block">IDEAS INTO</span>
              <span className="block">
                <span className="text-[var(--accent-lime)]">CODE.</span>
              </span>
              <span className="block font-medium text-[var(--text-primary)]/90">
                IMPACT INTO
              </span>
              <span className="block">
                <span className="text-[var(--accent-lime)]">REALITY.</span>
              </span>
            </motion.h1>

            {/* Role Bar */}
            <motion.div
              {...headingMotion(0.2)}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[var(--border-color)] py-3 font-mono text-xs tracking-widest text-[var(--text-primary)] sm:text-sm"
            >
              <span className="font-semibold text-[var(--accent-lime)]">
                {PROFILE.roles[0]}
              </span>
              <span aria-hidden="true" className="text-[var(--muted-green)]">
                //
              </span>
              <span>{PROFILE.roles[1]}</span>
            </motion.div>

            {/* Intro & Additional Info */}
            <motion.div {...headingMotion(0.28)} className="mt-6 max-w-2xl space-y-4">
              <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                I&apos;m an MCA student passionate about building modern web applications,
                developing reliable backend systems, and solving real-world problems
                through technology.
              </p>

              <ul className="grid grid-cols-1 gap-2 pt-1 font-mono text-xs text-[var(--text-secondary)] sm:grid-cols-2">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-lime)]" />
                  <span>Based in {PROFILE.location}.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent-lime)]" />
                  <span>{PROFILE.availability}.</span>
                </li>
                <li className="flex items-start gap-2 sm:col-span-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--muted-green)]" />
                  <span>Interested in {PROFILE.interests}.</span>
                </li>
              </ul>
            </motion.div>

            {/* Primary CTAs & Social Links */}
            <motion.div
              {...headingMotion(0.36)}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 bg-[var(--accent-lime)] px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-[var(--accent-lime-contrast)] uppercase transition-transform hover:-translate-y-0.5"
                >
                  Explore My Work
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2.5 border border-[var(--border-color)] bg-[var(--bg-secondary)] px-6 py-3.5 font-mono text-xs font-medium tracking-wider text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </MagneticButton>
            </motion.div>

            <motion.div
              {...headingMotion(0.42)}
              className="mt-7 flex flex-wrap items-center gap-5 font-mono text-xs text-[var(--text-secondary)]"
            >
              <span className="text-[var(--muted-green)] uppercase">Connect //</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lime-underline gap-1.5 py-0.5 transition-colors hover:text-[var(--text-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lime-underline gap-1.5 py-0.5 transition-colors hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="lime-underline gap-1.5 py-0.5 transition-colors hover:text-[var(--text-primary)]"
              >
                <Mail className="h-3.5 w-3.5" />
                Email
              </a>
            </motion.div>
          </div>

          {/* Right Creative Engineering Composition */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 sm:p-6">
              {/* Subtle Lime Circular Accent Behind Composition */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full border border-[var(--accent-lime)]/30 bg-[var(--accent-lime)]/10 blur-[1px]"
              />

              {/* Rotating Technical Ring Accent */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                animate={prefersReduced ? undefined : { rotate: 360 }}
                transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -right-7 -bottom-7 h-24 w-24 text-[var(--accent-lime)]/45"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="36"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="2 8"
                />
                <circle cx="60" cy="8" r="3" fill="currentColor" />
              </motion.svg>

              {/* Top Technical Coordinate Bar */}
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--muted-green)] uppercase">
                <span>SYS.PROFILE // RK-26</span>
                <span>25.43°N 81.84°E</span>
              </div>

              {/* Floating Code Annotation Pills */}
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent-lime)]">
                  POST /api/auth/jwt
                </span>
                <span className="border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  MongoDB + MySQL
                </span>
                <span className="border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  Java · C++ · React
                </span>
              </div>

              {/* Interactive Terminal Interface */}
              <div className="border border-[var(--border-color)] bg-[var(--bg-primary)]">
                {/* Terminal Window Header */}
                <div className="flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 text-[var(--accent-lime)]" />
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      rishi@dev-workspace:~
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[var(--border-color)]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--muted-green)]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--accent-lime)]" />
                  </div>
                </div>

                {/* Terminal Output Area */}
                <div className="min-h-[210px] space-y-3 p-4 font-mono text-xs">
                  {history.length === 0 && (
                    <p className="text-[var(--muted-green)]">
                      Terminal cleared. Click a command below or type &quot;help&quot;.
                    </p>
                  )}

                  {history.map((entry, idx) => (
                    <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                      <div className="flex items-center gap-2 text-[var(--text-primary)]">
                        <span className="text-[var(--accent-lime)]">$</span>
                        <span>{entry.cmd}</span>
                      </div>
                      <div className="space-y-0.5 pl-4 text-[var(--text-secondary)]">
                        {entry.output.map((line, lIdx) => (
                          <div key={lIdx}>{line}</div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Terminal Input */}
                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2 border-t border-[var(--border-color)] bg-[var(--bg-card)]/50 px-4 py-2.5 font-mono text-xs"
                >
                  <label htmlFor="hero-terminal-input" className="text-[var(--accent-lime)]">
                    $
                  </label>
                  <input
                    id="hero-terminal-input"
                    type="text"
                    value={inputCmd}
                    onChange={(e) => setInputCmd(e.target.value)}
                    placeholder="type command (stack, focus, projects...)"
                    className="w-full bg-transparent text-[var(--text-primary)] placeholder:text-[var(--muted-green)] focus:outline-none"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </form>
              </div>

              {/* Quick Interactive Command Chips */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-[10px] text-[var(--muted-green)] uppercase">
                  Try:
                </span>
                {['whoami', 'stack', 'focus', 'projects', 'clear'].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="border border-[var(--border-color)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] cursor-pointer"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
