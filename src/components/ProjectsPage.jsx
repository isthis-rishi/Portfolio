import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  Search,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import Reveal from './Reveal';
import {
  ProjectActions,
  ProjectPreviewModal,
  ProjectVisual,
} from './ProjectVisual';
import { PROJECTS } from '../data/projects';

export default function ProjectsPage({ onBack }) {
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [previewProject, setPreviewProject] = useState(null);

  // Collect all unique tags across projects in order of appearance
  const allTags = useMemo(() => {
    const seen = new Set();
    const list = [];
    PROJECTS.forEach((project) => {
      project.tags.forEach((tag) => {
        if (!seen.has(tag)) {
          seen.add(tag);
          list.push(tag);
        }
      });
    });
    return ['All', ...list];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesTag =
        selectedTag === 'All' || project.tags.includes(selectedTag);

      if (!matchesTag) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.category,
        project.description,
        ...project.tags,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [query, selectedTag]);

  const resetFilters = () => {
    setQuery('');
    setSelectedTag('All');
  };

  return (
    <section className="relative min-h-[calc(100vh-8rem)] border-b border-[var(--border-color)] py-12 sm:py-20">
      <div
        aria-hidden="true"
        className="bg-arch-dots pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Back Navigation */}
        <Reveal>
          <button
            type="button"
            onClick={onBack}
            className="mb-8 inline-flex items-center gap-2 border border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-2 font-mono text-xs text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </button>
        </Reveal>

        {/* Page Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[var(--border-color)] pb-10 md:flex-row md:items-end">
          <Reveal delay={0.05}>
            <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-widest text-[var(--muted-green)] uppercase">
              <span className="text-[var(--accent-lime)]">ARCHIVE //</span>
              <span>All Projects</span>
            </div>
            <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Every build.
              <br />
              <span className="text-[var(--accent-lime)]">Search &amp; explore.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">
              Showing{' '}
              <span className="font-semibold text-[var(--accent-lime)]">
                {filteredProjects.length}
              </span>{' '}
              of {PROJECTS.length} projects
            </div>
          </Reveal>
        </div>

        {/* Search Bar + Tag Filter Controls */}
        <Reveal delay={0.12}>
          <div className="mb-12 space-y-5 border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 sm:p-6">
            {/* Search Input */}
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--accent-lime)]"
              />
              <label htmlFor="projects-search-input" className="sr-only">
                Search projects by title, category, description, or tag
              </label>
              <input
                id="projects-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects by name, domain, technology, or tag..."
                className="w-full border border-[var(--border-color)] bg-[var(--bg-primary)] py-3.5 pr-11 pl-11 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--muted-green)] focus:border-[var(--accent-lime)] focus:outline-none sm:text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Interactive Tag Filter Bar */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-[var(--muted-green)] uppercase">
                  <Tag className="h-3 w-3 text-[var(--accent-lime)]" />
                  Filter by Tag
                </span>
                {(query || selectedTag !== 'All') && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="font-mono text-[11px] text-[var(--accent-lime)] underline-offset-4 hover:underline cursor-pointer"
                  >
                    Reset Filters
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => {
                  const isActive = selectedTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setSelectedTag(isActive && tag !== 'All' ? 'All' : tag)
                      }
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[var(--accent-lime)] bg-[var(--accent-lime)] font-semibold text-[var(--accent-lime-contrast)]'
                          : 'border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Filtered Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className={`group flex flex-col justify-between border p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-6 ${
                  project.featured
                    ? 'border-[var(--accent-lime)]/60 bg-[var(--bg-secondary)] hover:border-[var(--accent-lime)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-secondary)]/60 hover:border-[var(--accent-lime)]/60'
                }`}
              >
                <div>
                  {/* Preview Container */}
                  <div className="mb-6 border border-[var(--border-color)] bg-[var(--bg-primary)] p-3">
                    <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] text-[var(--muted-green)]">
                      <span>
                        PRJ-{project.number} // {project.statusLabel.toUpperCase()}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="inline-flex items-center gap-1.5 border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[10px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] cursor-pointer"
                      >
                        <Eye className="h-3 w-3" />
                        Inspect
                      </button>
                    </div>
                    <div className="overflow-hidden">
                      <ProjectVisual project={project} />
                    </div>
                  </div>

                  {/* Header Metadata */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-3xl leading-none font-bold text-[var(--accent-lime)]">
                      {project.number}
                    </span>
                    <div className="h-5 w-[1px] bg-[var(--border-color)]" />
                    <span className="font-mono text-[11px] tracking-widest text-[var(--muted-green)] uppercase">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 border border-[var(--accent-lime)]/50 bg-[var(--accent-lime)]/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-lime)] uppercase">
                        <Sparkles className="h-3 w-3" />
                        Live
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  {/* Relevant Clickable Tags */}
                  <div className="mt-5">
                    <span className="mb-2 block font-mono text-[10px] tracking-widest text-[var(--muted-green)] uppercase">
                      Relevant Tags
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => {
                        const isTagSelected = selectedTag === tag;
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() =>
                              setSelectedTag(isTagSelected ? 'All' : tag)
                            }
                            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                              isTagSelected
                                ? 'border-[var(--accent-lime)] bg-[var(--accent-lime)] font-semibold text-[var(--accent-lime-contrast)]'
                                : 'border-[var(--accent-lime)]/35 bg-[var(--accent-lime)]/10 text-[var(--text-primary)] hover:border-[var(--accent-lime)]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full ${
                                isTagSelected
                                  ? 'bg-[var(--accent-lime-contrast)]'
                                  : 'bg-[var(--accent-lime)]'
                              }`}
                            />
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Consistently Positioned Live Demo & GitHub Actions */}
                <ProjectActions project={project} className="mt-6 pt-4" />
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-[var(--border-color)] bg-[var(--bg-secondary)] p-12 text-center">
            <p className="font-display text-2xl font-bold text-[var(--text-primary)]">
              No projects match your current filter.
            </p>
            <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
              Try clearing the search query or selecting another tag.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 bg-[var(--accent-lime)] px-5 py-2.5 font-mono text-xs font-semibold text-[var(--accent-lime-contrast)] uppercase cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
}
