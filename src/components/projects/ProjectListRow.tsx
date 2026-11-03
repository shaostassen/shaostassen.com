import Link from "next/link";
import { projectHref } from "@/components/projects/ProjectCard";
import { focusRing } from "@/components/ui/styles";
import { categoryLabels, type Project } from "@/content/schema";
import { cn } from "@/lib/cn";

/** Columns shared by the header and every row, from `md` up. */
export const listColumns =
  "md:grid-cols-[8rem_minmax(0,1.5fr)_minmax(0,1.2fr)_minmax(0,1fr)]";

/**
 * One line of the projects archive: when, what, built with, key result.
 * Denser than a card, so a long list scans quickly. The title is still an h3
 * and the row is still one link, so the page outline and the link names match
 * the grid view.
 */
export function ProjectListRow({ project }: { project: Project }) {
  const href = projectHref(project);
  const metric = project.metrics?.[0];

  const inner = (
    <div
      className={cn(
        "grid gap-x-6 gap-y-1 py-4 transition-colors duration-200 md:items-baseline",
        listColumns,
        href && "group-hover:bg-surface",
      )}
    >
      <p className="font-mono text-xs text-muted">{project.timeframe ?? "—"}</p>
      <h3 className="font-display text-subtitle font-semibold">
        {project.title}
        {project.status === "in-progress" && (
          <span className="ml-2 font-mono text-xs font-normal text-muted">
            in progress
          </span>
        )}
        {href && (
          <span aria-hidden="true" className="ml-2 text-accent">
            →
          </span>
        )}
      </h3>
      <p className="font-mono text-xs text-muted">
        <span className="text-foreground">
          {categoryLabels[project.category]}
        </span>
        {" / "}
        {project.tags.slice(0, 3).join(" · ")}
      </p>
      <p className="font-mono text-sm">
        {metric && (
          <>
            <span className="text-muted">{metric.label}: </span>
            <span className="text-accent">{metric.value}</span>
          </>
        )}
      </p>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className={cn("group block", focusRing)}>
        {inner}
      </Link>
    );
  }
  return inner;
}
