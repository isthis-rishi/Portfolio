import { useEffect } from 'react';
import {
  Activity,
  ArrowUpRight,
  FileSearch,
  FolderGit2,
  Globe,
  Lock,
  Radio,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export function ProjectVisual({ project, zoomed = false }) {
  const baseBox =
    'relative h-full w-full overflow-hidden border border-[var(--border-color)] bg-[var(--bg-primary)] transition-transform duration-500 ease-out ' +
    (zoomed ? '' : 'group-hover:scale-[1.03]');

  if (project.previewType === 'suraksha') {
    return (
      <div className={baseBox}>
        <div className="bg-arch-dots absolute inset-0 opacity-45" />
        <div className="relative flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--muted-green)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--muted-green)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--accent-lime)]" />
          </div>
          <span className="border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
            {project.previewDomain}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent-lime)]">
            <Radio className="h-3 w-3" />
            LIVE
          </span>
        </div>

        <div className="relative space-y-4 p-5 sm:p-6">
          <div className="flex items-center justify-between border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
            <div className="space-y-1.5">
              <span className="inline-block bg-[var(--accent-lime)]/15 px-2 py-0.5 font-mono text-[10px] text-[var(--accent-lime)]">
                CRISIS RESPONSE COMMAND
              </span>
              <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                Large-Scale Gathering Coordination
              </p>
              <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                Centralized Situational Awareness Hub
              </p>
            </div>
            <div className="hidden h-11 w-11 items-center justify-center border border-[var(--accent-lime)]/50 font-mono text-xs font-bold text-[var(--accent-lime)] sm:flex">
              SK
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {['Emergency Ops', 'Situational Map', 'Info Dispatch'].map((item, idx) => (
              <div
                key={item}
                className="border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3"
              >
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[var(--muted-green)]">
                  <span>0{idx + 1}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)]" />
                </div>
                <div className="font-mono text-[11px] font-medium text-[var(--text-primary)]">
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.previewType === 'fpmis') {
    return (
      <div className={baseBox}>
        <div className="bg-arch-grid absolute inset-0 opacity-45" />
        <div className="relative flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--muted-green)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--muted-green)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--accent-lime)]" />
          </div>
          <span className="truncate border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
            {project.previewDomain}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent-lime)]">
            <FileSearch className="h-3 w-3" />
            LIVE
          </span>
        </div>

        <div className="relative space-y-3 p-5 sm:p-6">
          <div className="flex items-center justify-between border border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-3">
            <div>
              <span className="font-mono text-[10px] text-[var(--accent-lime)] uppercase">
                Forensic Intelligence Portal
              </span>
              <p className="mt-0.5 font-display text-sm font-bold text-[var(--text-primary)]">
                Post-Mortem Investigation Workflows
              </p>
            </div>
            <Lock className="h-4 w-4 text-[var(--accent-lime)]" />
          </div>

          <div className="space-y-2 font-mono text-[11px]">
            {[
              { step: '01', label: 'CENTRALIZED CASE INTAKE', tag: 'INDEXED' },
              { step: '02', label: 'INVESTIGATION WORKFLOW', tag: 'STRUCTURED' },
              { step: '03', label: 'FORENSIC RECORD HANDLING', tag: 'VERIFIED' },
            ].map((row) => (
              <div
                key={row.step}
                className="flex items-center justify-between border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3.5 py-2"
              >
                <span className="text-[var(--text-primary)]">
                  <span className="mr-2 text-[var(--accent-lime)]">{row.step}</span>
                  {row.label}
                </span>
                <span className="text-[10px] text-[var(--muted-green)]">{row.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.previewType === 'healthlink') {
    return (
      <div className={baseBox}>
        <div className="bg-arch-dots absolute inset-0 opacity-40" />
        <div className="relative flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Activity className="h-3.5 w-3.5 text-[var(--accent-lime)]" />
            <span className="font-mono text-[10px] text-[var(--text-secondary)]">
              AI + COMMUNITY HEALTHCARE
            </span>
          </div>
          <span className="font-mono text-[10px] text-[var(--accent-lime)]">
            FULL-STACK
          </span>
        </div>

        <div className="relative space-y-3.5 p-5 sm:p-6">
          <div className="flex items-center justify-between border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3.5">
            <div>
              <span className="inline-block bg-[var(--accent-lime)]/15 px-2 py-0.5 font-mono text-[10px] text-[var(--accent-lime)]">
                PATIENTS · DOCTORS · CLINICS · PHARMACIES
              </span>
              <p className="mt-1.5 font-display text-sm font-bold text-[var(--text-primary)]">
                Integrated Healthcare &amp; SOS Ecosystem
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { title: 'AI Symptom Checker', sub: 'Python · NLP/ML' },
              { title: 'SOS Live Tracking', sub: 'Facility Alerts' },
              { title: 'Role Dashboards', sub: 'React · JWT Auth' },
              { title: 'Data & Realtime', sub: 'MySQL · Firebase' },
            ].map((mod) => (
              <div
                key={mod.title}
                className="border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3"
              >
                <div className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                  {mod.title}
                </div>
                <div className="mt-1 font-mono text-[10px] text-[var(--accent-lime)]">
                  {mod.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={baseBox}>
      <div className="bg-arch-grid absolute inset-0 opacity-45" />
      <div className="relative flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-2.5">
        <span className="font-mono text-[10px] text-[var(--text-secondary)]">
          RBLA // ACCESS CONTROL MATRIX
        </span>
        <Lock className="h-3.5 w-3.5 text-[var(--accent-lime)]" />
      </div>
      <div className="relative space-y-2.5 p-5 sm:p-6 font-mono text-[11px]">
        <div className="border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-[var(--text-primary)]">
          USER AUTHENTICATION &amp; ROLE-SPECIFIC INTERFACES
        </div>
        {[
          { role: 'ADMIN', perm: 'SYSTEM & PERMISSION MANAGEMENT' },
          { role: 'INSTRUCTOR', perm: 'STRUCTURED LEARNING MODULES' },
          { role: 'LEARNER', perm: 'ROLE-SCOPED COURSE ACCESS' },
        ].map((row) => (
          <div
            key={row.role}
            className="flex items-center justify-between border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3.5 py-2.5"
          >
            <span className="font-semibold text-[var(--accent-lime)]">
              {row.role}
            </span>
            <span className="text-[10px] text-[var(--text-secondary)]">
              {row.perm}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectActions({ project, className = '' }) {
  const activeSlotClass =
    'inline-flex items-center justify-between gap-2 border border-[var(--accent-lime)]/55 bg-[var(--bg-primary)] px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[var(--accent-lime)] uppercase transition-colors hover:bg-[var(--accent-lime)] hover:text-[var(--accent-lime-contrast)]';
  const pendingSlotClass =
    'inline-flex items-center justify-between gap-2 border border-dashed border-[var(--border-color)] bg-[var(--bg-primary)]/60 px-4 py-2.5 font-mono text-xs tracking-wider text-[var(--muted-green)] uppercase select-none';

  return (
    <div
      className={`grid grid-cols-1 gap-3 border-t border-[var(--border-color)] pt-5 sm:grid-cols-2 ${className}`}
    >
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={activeSlotClass}
        >
          <span className="inline-flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 shrink-0" />
            Live Demo
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
      ) : (
        <span aria-disabled="true" className={pendingSlotClass}>
          <span className="inline-flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 shrink-0" />
            Live Demo
          </span>
          <span className="text-[10px]">Pending</span>
        </span>
      )}

      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={activeSlotClass}
        >
          <span className="inline-flex items-center gap-2">
            <FolderGit2 className="h-3.5 w-3.5 shrink-0" />
            GitHub
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
      ) : (
        <span aria-disabled="true" className={pendingSlotClass}>
          <span className="inline-flex items-center gap-2">
            <FolderGit2 className="h-3.5 w-3.5 shrink-0" />
            GitHub
          </span>
          <span className="text-[10px]">Pending</span>
        </span>
      )}
    </div>
  );
}

export function ProjectPreviewModal({ project, onClose }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const badges = project?.stack?.length > 0 ? project.stack : project?.tags || [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-[var(--border-color)] pb-4">
              <div>
                <span className="font-mono text-xs text-[var(--accent-lime)]">
                  PROJECT {project.number} // {project.category.toUpperCase()}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="flex h-8 w-8 items-center justify-center border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ProjectVisual project={project} zoomed />

            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.description}
            </p>

            <div className="mt-5 space-y-4 border-t border-[var(--border-color)] pt-4">
              <div className="flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 border border-[var(--accent-lime)]/35 bg-[var(--accent-lime)]/10 px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)]"
                    />
                    {badge}
                  </span>
                ))}
              </div>

              <ProjectActions project={project} className="pt-4" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
