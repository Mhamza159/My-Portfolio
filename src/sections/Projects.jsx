import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { PROJECT_CATEGORIES, projectsData } from "../data/projects";
import { SectionHeader } from "../components/SectionHeader";
import { Tag } from "../components/Tag";
import { Button } from "../components/Button";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectIndexRow } from "../components/ProjectIndexRow";
import { HoverPreview } from "../components/HoverPreview";
import { CaseStudyDrawer } from "../components/CaseStudyDrawer";

const VIEW_STORAGE_KEY = "hh-projects-view";

const getInitialView = () => {
  try {
    const saved = localStorage.getItem(VIEW_STORAGE_KEY);
    return saved === "index" ? "index" : "grid";
  } catch {
    return "grid";
  }
};

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState(getInitialView);
  const [selectedProjectId, setSelectedProjectId] = useState(() => {
    const hash = window.location.hash;
    if (hash.startsWith("#project-")) {
      return hash.replace("#project-", "");
    }
    return null;
  });
  const [hoveredProject, setHoveredProject] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const searchInputRef = useRef(null);

  const featuredProject = useMemo(
    () => projectsData.find((p) => p.featured) || projectsData[0],
    []
  );

  const filterTabs = useMemo(() => {
    return PROJECT_CATEGORIES.map((label) => ({
      label,
      count:
        label === "All"
          ? projectsData.length
          : projectsData.filter((p) => p.category === label).length,
    }));
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return projectsData.filter((project) => {
      const matchesCat =
        activeFilter === "All" || project.category === activeFilter;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [activeFilter, searchQuery]);

  const selectedProject = useMemo(
    () => projectsData.find((p) => p.id === selectedProjectId) || null,
    [selectedProjectId]
  );

  // Persist Grid / Index view preference
  useEffect(() => {
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, viewMode);
    } catch {
      // Ignore storage errors
    }
  }, [viewMode]);

  // Sync URL hash for linkable case studies
  useEffect(() => {
    if (selectedProjectId) {
      window.history.replaceState(null, "", `#project-${selectedProjectId}`);
    } else if (window.location.hash.startsWith("#project-")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, [selectedProjectId]);

  // '/' shortcut focuses search input (unless typing inside an input/textarea or drawer open)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (selectedProjectId) return;
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.target?.isContentEditable) {
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProjectId]);

  const openDrawer = (project) => {
    setHoveredProject(null);
    setSelectedProjectId(project.id);
  };

  const closeDrawer = () => {
    setSelectedProjectId(null);
  };

  const cycleProject = (direction) => {
    const pool = filteredProjects.length > 0 ? filteredProjects : projectsData;
    const currentIdx = pool.findIndex((p) => p.id === selectedProjectId);
    if (currentIdx === -1) {
      setSelectedProjectId(pool[0]?.id || null);
      return;
    }
    const nextIdx = (currentIdx + direction + pool.length) % pool.length;
    setSelectedProjectId(pool[nextIdx].id);
  };

  const clearFilters = () => {
    setActiveFilter("All");
    setSearchQuery("");
  };

  const shownPadded = String(filteredProjects.length).padStart(2, "0");
  const totalPadded = String(projectsData.length).padStart(2, "0");

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-28 md:py-36 border-b border-line theme-surface"
    >
      <div className="editorial-container">
        <SectionHeader
          number="03"
          label="Selected Work"
          title="Things I've built, carefully."
          emphasis="carefully."
          subtitle={`${projectsData.length} projects`}
          headingId="projects-heading"
        />

        {/* A. Featured Case Study Row */}
        {featuredProject && (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-16 mb-12 border-b border-line">
            {/* Printed plate screenshot */}
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => openDrawer(featuredProject)}
                className="group block w-full bg-paper-sunk p-4 sm:p-6 rounded-[4px] border border-line text-left cursor-pointer theme-surface"
                aria-label={`Open ${featuredProject.title} case study`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-line bg-paper">
                  <img
                    src={featuredProject.image}
                    alt={`${featuredProject.title} featured preview`}
                    loading="lazy"
                    decoding="async"
                    width={1280}
                    height={800}
                    className="w-full h-full object-cover object-top transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            </div>

            {/* Editorial case summary */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted mb-3">
                <span className="text-accent">{featuredProject.index}</span> — Featured ·{" "}
                {featuredProject.category}
              </p>

              <h3 className="font-serif font-normal text-[2.25rem] sm:text-[2.5rem] leading-[1.08] tracking-[-0.02em] text-ink mb-4">
                <button
                  type="button"
                  onClick={() => openDrawer(featuredProject)}
                  className="text-left hover:text-accent transition-colors duration-200 cursor-pointer"
                >
                  {featuredProject.title}
                </button>
              </h3>

              <p className="font-sans text-[15px] text-ink-soft leading-[1.7] mb-5">
                {featuredProject.description}
              </p>

              <div className="mb-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2">
                  What I did
                </p>
                <ul className="space-y-1.5 font-sans text-sm text-ink-soft">
                  {featuredProject.built.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-ink-muted shrink-0">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-7">
                {featuredProject.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <Button
                  as="a"
                  href={featuredProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  arrow="upRight"
                >
                  Live site
                </Button>
                <a
                  href={featuredProject.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-[13px] text-ink hover:text-accent inline-flex items-center gap-1 min-h-[44px]"
                >
                  <span>Source code</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  onClick={() => openDrawer(featuredProject)}
                  className="editorial-link font-mono text-[13px] text-ink-muted hover:text-ink inline-flex items-center gap-1 min-h-[44px] cursor-pointer"
                >
                  <span>Case study</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </article>
        )}

        {/* B. Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-4 mb-10 border-y border-line theme-surface">
          {/* Category filter tabs */}
          <div className="flex flex-wrap items-center gap-5">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.label;
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setActiveFilter(tab.label)}
                  className={`font-mono text-[13px] min-h-[44px] inline-flex items-center gap-1 cursor-pointer transition-colors duration-150 ${
                    isActive
                      ? "text-ink underline underline-offset-8 decoration-1"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="text-[11px] text-ink-muted">({tab.count})</span>
                </button>
              );
            })}
          </div>

          {/* Search input + View toggle + Live count */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-5">
            <div className="relative flex items-center border-b border-line focus-within:border-ink transition-colors w-full sm:w-64">
              <label htmlFor="project-search" className="sr-only">
                Search projects by name or technology
              </label>
              <input
                id="project-search"
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setSearchQuery("");
                    e.currentTarget.blur();
                  }
                }}
                placeholder="Search by name or tech"
                className="w-full bg-transparent py-2 pr-8 font-mono text-[13px] text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 font-mono text-[11px] text-ink-muted border border-line rounded-[4px] px-1.5 py-0.5"
              >
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="cursor-pointer hover:text-ink"
                  >
                    Esc
                  </button>
                ) : (
                  "/"
                )}
              </span>
            </div>

            {/* Grid / Index toggle */}
            <div
              role="group"
              aria-label="Projects view mode"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ink-muted"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`min-h-[44px] px-1 cursor-pointer ${
                  viewMode === "grid"
                    ? "text-ink underline underline-offset-4"
                    : "hover:text-ink"
                }`}
              >
                Grid
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                aria-pressed={viewMode === "index"}
                className={`min-h-[44px] px-1 cursor-pointer ${
                  viewMode === "index"
                    ? "text-ink underline underline-offset-4"
                    : "hover:text-ink"
                }`}
              >
                Index
              </button>
            </div>

            {/* Live count */}
            <span className="font-mono text-[12px] text-ink-muted whitespace-nowrap">
              Showing {shownPadded} / {totalPadded}
            </span>
          </div>
        </div>

        {/* C / D / E: Grid, Index, or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center border-b border-line">
            <p className="font-serif text-3xl text-ink mb-2">
              {searchQuery.trim()
                ? "Nothing matches that yet."
                : `No ${activeFilter} projects added yet.`}
            </p>
            <p className="font-mono text-[12px] text-ink-muted mb-6">
              {searchQuery.trim()
                ? 'Try "mern", "react", or "api"'
                : "Add items with this category in src/data/projects.js"}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="font-mono text-[13px] text-accent editorial-link-always cursor-pointer min-h-[44px] px-2"
            >
              Clear filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            style={{ gap: "2.5rem 2rem" }}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  onOpen={openDrawer}
                />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-12 gap-4 pb-3 border-b border-line font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              <span className="col-span-2 md:col-span-1">No.</span>
              <span className="col-span-8 md:col-span-5">Project</span>
              <span className="hidden md:block md:col-span-5">Stack</span>
              <span className="col-span-2 md:col-span-1 text-right">Open</span>
            </div>
            {filteredProjects.map((project) => (
              <ProjectIndexRow
                key={project.id}
                project={project}
                onOpen={openDrawer}
                onHoverStart={(proj, e) => {
                  setCursorPos({ x: e.clientX, y: e.clientY });
                  setHoveredProject(proj);
                }}
                onHoverMove={(e) => {
                  setCursorPos({ x: e.clientX, y: e.clientY });
                }}
                onHoverEnd={() => setHoveredProject(null)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating preview image in Index mode */}
      <HoverPreview project={hoveredProject} cursorPos={cursorPos} />

      {/* Case Study Slide-over Drawer */}
      <CaseStudyDrawer
        project={selectedProject}
        totalCount={projectsData.length}
        onClose={closeDrawer}
        onPrev={() => cycleProject(-1)}
        onNext={() => cycleProject(1)}
      />
    </section>
  );
};
