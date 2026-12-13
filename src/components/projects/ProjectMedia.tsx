import { ProjectClip } from "@/components/projects/ProjectClip";
import { cn } from "@/lib/cn";
import type { Project } from "@/content/schema";

export type ProjectMediaProps = {
  project: Project;
  className?: string;
  /**
   * The image is likely to be the page's largest paint: load it eagerly at
   * high priority. A lazy LCP image waits for layout before it even starts
   * fetching, which Lighthouse flags and which cost `/projects` its margin.
   */
  priority?: boolean;
};

/** Whether the card's media already carries the headline metric. */
export function mediaShowsMetric(project: Project): boolean {
  return !project.cover && Boolean(project.metrics?.[0]);
}

/**
 * The picture at the top of a project card: the project's own cover when it
 * has one, otherwise a readout tile.
 *
 * The tile is the honest fallback. A project with no good visual (a
 * benchmark, a fault campaign, a remote machine) gets its real headline number
 * set large on a plain panel, the way an instrument would show it — rather than
 * a stock illustration or a blank box. It is content, not texture, so it is
 * not aria-hidden.
 *
 * Framed with the same corner brackets as the photo plates.
 */
export function ProjectMedia({
  project,
  className,
  priority = false,
}: ProjectMediaProps) {
  const metric = project.metrics?.[0];

  return (
    <div
      className={cn(
        "brackets relative aspect-video w-full overflow-hidden border-b border-border bg-background",
        className,
      )}
    >
      {project.cover ? (
        // Plain <img>: the export is unoptimized by config, and the cover is
        // already a small WebP cut to 16:9 by scripts/make-covers.mjs.
        // alt="" on purpose: the card's heading names the project, so reading
        // the cover's description too would announce it twice inside one link.
        // `cover.alt` is for where the image stands alone (the case study).
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.cover.src}
          alt=""
          width={1120}
          height={630}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col justify-end gap-2 bg-surface p-6">
          {metric && (
            <>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                {metric.label}
              </p>
              <p className="font-display text-title font-semibold text-accent sm:text-3xl">
                {metric.value}
              </p>
            </>
          )}
        </div>
      )}
      {project.cover && project.clip && <ProjectClip src={project.clip} />}
    </div>
  );
}
