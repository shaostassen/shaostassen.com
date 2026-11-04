"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import {
  categoryLabels,
  projectCategories,
  projectTracks,
  trackLabels,
  type Project,
} from "@/content/schema";
import { ProjectCard } from "@/components/projects/ProjectCard";
import {
  listColumns,
  ProjectListRow,
} from "@/components/projects/ProjectListRow";
import { controlButton } from "@/components/ui/styles";

const ALL = "all";
type Filter = (typeof projectCategories)[number] | typeof ALL;
type View = "grid" | "list";

/** Keeps the URL minimal: defaults add no params, so `/projects` stays clean. */
function urlFor(filter: Filter, view: View, featuredOnly: boolean): string {
  const q = new URLSearchParams();
  if (filter !== ALL) q.set("category", filter);
  if (view === "list") q.set("view", "list");
  if (featuredOnly) q.set("featured", "1");
  const qs = q.toString();
  return qs ? `/projects?${qs}` : "/projects";
}

const toggle = (on: boolean) =>
  cn(
    controlButton,
    on
      ? "border-accent text-accent"
      : "border-border text-muted hover:border-muted hover:text-foreground",
  );

function isCategory(v: string | null): v is (typeof projectCategories)[number] {
  return (projectCategories as readonly string[]).includes(v ?? "");
}

/**
 * Category filter + track-grouped grid or list. All cards are in the
 * prerendered HTML (the defaults are "all" and "grid"); the URL
 * (?category=…&view=list&featured=1) deep-links all three and is applied
 * after hydration.
 */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>(ALL);
  const [view, setView] = useState<View>("grid");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("category");
    if (isCategory(fromUrl)) setActive(fromUrl);
    if (params.get("view") === "list") setView("list");
    if (params.get("featured") === "1") setFeaturedOnly(true);
  }, []);

  function update(next: { filter?: Filter; view?: View; featured?: boolean }) {
    const filter = next.filter ?? active;
    const nextView = next.view ?? view;
    const featured = next.featured ?? featuredOnly;
    setActive(filter);
    setView(nextView);
    setFeaturedOnly(featured);
    window.history.replaceState(null, "", urlFor(filter, nextView, featured));
  }

  const filtered = projects.filter(
    (p) =>
      (active === ALL || p.category === active) &&
      (!featuredOnly || p.featured),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {([ALL, ...projectCategories] as Filter[]).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => update({ filter: c })}
              className={toggle(active === c)}
            >
              {c === ALL ? "All" : categoryLabels[c]}
            </button>
          ))}
        </div>

        <div
          role="group"
          aria-label="Layout and selection"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={featuredOnly}
            onClick={() => update({ featured: !featuredOnly })}
            className={toggle(featuredOnly)}
          >
            Featured only
          </button>
          <button
            type="button"
            aria-pressed={view === "grid"}
            onClick={() => update({ view: "grid" })}
            className={toggle(view === "grid")}
          >
            Grid
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            onClick={() => update({ view: "list" })}
            className={toggle(view === "list")}
          >
            List
          </button>
        </div>
      </div>

      {projectTracks.map((track, trackIndex) => {
        const group = filtered.filter((p) => p.track === track);
        const trackTotal = projects.filter((p) => p.track === track).length;
        return (
          <section
            key={track}
            aria-labelledby={`track-${track}`}
            className="mt-14"
          >
            <h2 id={`track-${track}`} className="font-display text-title">
              {trackLabels[track]}
            </h2>
            {group.length > 0 && view === "list" ? (
              <div className="mt-6">
                <div
                  aria-hidden="true"
                  className={cn(
                    "hidden gap-x-6 border-b border-border pb-2 font-mono text-xs uppercase tracking-wider text-muted md:grid",
                    listColumns,
                  )}
                >
                  <span>When</span>
                  <span>Project</span>
                  <span>Built with</span>
                  <span>Key result</span>
                </div>
                <div className="divide-y divide-border border-b border-border">
                  {group.map((p) => (
                    <ProjectListRow key={p.slug} project={p} />
                  ))}
                </div>
              </div>
            ) : group.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.map((p, i) => (
                  <ProjectCard
                    key={p.slug}
                    project={p}
                    priority={trackIndex === 0 && i === 0}
                  />
                ))}
              </div>
            ) : (
              <p className="mt-4 font-mono text-sm text-muted">
                {trackTotal === 0
                  ? "write-ups in progress"
                  : "no projects in this category yet"}
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
