import { useState } from 'react';
import {
  ArrowRight,
  Eye,
  Sparkles,
} from 'lucide-react';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';
import {
  ProjectActions,
  ProjectPreviewModal,
  ProjectVisual,
} from './ProjectVisual';
import { PROJECTS } from '../data/projects';

const MAX_FEATURED_PROJECTS = 3;

export default function Projects({ onViewAll }) {
  const [previewProject, setPreviewProject] = useState(null);
  const visibleProjects = PROJECTS.slice(0, MAX_FEATURED_PROJECTS);

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-color)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-[var(--muted-green)] uppercase">
              <span className="text-[var(--accent-lime)]">03 //</span>
              <span>Featured Projects</span>
            </div>
            <h2 className="font-display text-4xl leading-[1.02] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Selected experiments.
              <br />
              <span className="text-[var(--accent-lime)]">Real solutions.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Showing {visibleProjects.length} of {PROJECTS.length} selected builds.
              Explore the full archive to search and filter across all projects.
            </p>
          </Reveal>
        </div>

        {/* Alternating Editorial Project Showcase (Max 3 Projects) */}
        <div className="space-y-14 sm:space-y-20">
          {visibleProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const isFeatured = project.featured;

            return (
              <Reveal key={project.id} delay={0.05}>
                <article
                  className={`group grid grid-cols-1 items-center gap-8 border p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-8 lg:grid-cols-12 lg:gap-10 ${
                    isFeatured
                      ? 'border-[var(--accent-lime)]/60 bg-[var(--bg-secondary)] hover:border-[var(--accent-lime)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-secondary)]/50 hover:border-[var(--accent-lime)]/60'
                  }`}
                >
                  {/* Visual Preview Container */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="relative overflow-hidden border border-[var(--border-color)] bg-[var(--bg-primary)] p-3 sm:p-4">
                      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[var(--muted-green)]">
                        <span>
                          PRJ-{project.number} // {project.statusLabel.toUpperCase()}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPreviewProject(project)}
                          className="inline-flex items-center gap-1.5 border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[10px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] cursor-pointer"
                        >
                          <Eye className="h-3 w-3" />
                          Inspect Preview
                        </button>
                      </div>

                      <div className="overflow-hidden">
                        <ProjectVisual project={project} />
                      </div>
                    </div>
                  </div>

                  {/* Project Narrative & Stack */}
                  <div
                    className={`flex h-full flex-col justify-between lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-4xl leading-none font-bold text-[var(--accent-lime)] sm:text-5xl">
                        {project.number}
                      </span>
                      <div className="h-6 w-[1px] bg-[var(--border-color)]" />
                      <span className="font-mono text-xs tracking-widest text-[var(--muted-green)] uppercase">
                        {project.category}
                      </span>
                      {isFeatured && (
                        <span className="inline-flex items-center gap-1 border border-[var(--accent-lime)]/50 bg-[var(--accent-lime)]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-lime)] uppercase">
                          <Sparkles className="h-3 w-3" />
                          Live Deployment
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {project.description}
                    </p>

                    {/* Tech Stack / Relevant Tags */}
                    <div className="mt-6">
                      <span className="mb-2.5 block font-mono text-[10px] tracking-widest text-[var(--muted-green)] uppercase">
                        {project.stack.length > 0 ? 'Technology Stack' : 'Tags'}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {(project.stack.length > 0 ? project.stack : project.tags).map(
                          (item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 border border-[var(--accent-lime)]/35 bg-[var(--accent-lime)]/10 px-3 py-1 font-mono text-xs text-[var(--text-primary)] transition-colors group-hover:border-[var(--accent-lime)]/60"
                            >
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)]"
                              />
                              {item}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                    </div>

                    {/* Consistently Positioned Live Demo & GitHub Actions */}
                    <ProjectActions project={project} className="mt-7" />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* More Projects CTA */}
        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-center justify-between gap-6 border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:flex-row sm:p-8">
            <div>
              <span className="font-mono text-[11px] tracking-widest text-[var(--accent-lime)] uppercase">
                Complete Archive // {PROJECTS.length} Projects
              </span>
              <p className="mt-1 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                Want to explore all projects, search &amp; filter by tags?
              </p>
            </div>

            <MagneticButton>
              <a
                href="#/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onViewAll();
                }}
                className="inline-flex shrink-0 items-center gap-2.5 bg-[var(--accent-lime)] px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-[var(--accent-lime-contrast)] uppercase transition-transform hover:-translate-y-0.5"
              >
                More Projects ({PROJECTS.length})
                <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticButton>
          </div>
        </Reveal>
      </div>

      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
}
