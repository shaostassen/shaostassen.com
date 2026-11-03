import { CaseStudyToc } from "@/components/projects/CaseStudyToc";
import { Dot } from "@/components/ui/Dot";
import { Tag } from "@/components/ui/Tag";
import { accentLink } from "@/components/ui/styles";
import type { Project } from "@/content/schema";
import type { Heading } from "@/lib/headings";

export type AtAGlanceProps = {
  project: Project;
  minutes: number;
  headings: Heading[];
};

/**
 * The facts a skimmer wants before the prose: the project's key numbers,
 * what it was built with, where the code is, how long it takes to read, and
 * (desktop) where you are in it.
 *
 * It sits between the header and the body in the DOM, so on a phone it reads
 * as a summary above the text, and from `xl` the page grid moves the very same
 * element into a sticky right-hand column. One instance, never two — a
 * duplicated copy would put every metric on the page twice.
 */
export function AtAGlance({ project, minutes, headings }: AtAGlanceProps) {
  const { metrics, tags, repo, demo } = project;

  return (
    <aside aria-label="At a glance" className="space-y-8">
      {metrics && metrics.length > 0 && (
        <dl className="space-y-4">
          {metrics.map((m) => (
            <div key={m.label}>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                {m.label}
              </dt>
              <dd className="mt-1 font-display text-xl font-semibold leading-snug text-accent">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <p className="font-mono text-sm text-muted">
        {repo && (
          <a href={repo} className={accentLink}>
            repo ↗
          </a>
        )}
        {repo && demo && <Dot />}
        {demo && (
          <a href={demo} className={accentLink}>
            full reports ↗
          </a>
        )}
        {(repo || demo) && <Dot />}
        {minutes} min read
      </p>

      <CaseStudyToc headings={headings} />
    </aside>
  );
}
