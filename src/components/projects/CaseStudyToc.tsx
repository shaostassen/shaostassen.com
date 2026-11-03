"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import type { Heading } from "@/lib/headings";

/**
 * "On this page" for a case study, desktop only: below `xl` the studies are
 * short enough to read straight through, and the list would only push the
 * prose down. It renders in the server HTML as plain anchors, so it works
 * without JS; the script only marks which section is in view.
 */
export function CaseStudyToc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string | undefined>(headings[0]?.id);

  useEffect(() => {
    const targets = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        // First heading in reading order that is in the top quarter; if none
        // is, keep whatever was last active rather than flickering to nothing.
        const first = targets.find((t) => visible.has(t.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "0px 0px -75% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [headings]);

  return (
    <nav aria-label="On this page" className="hidden xl:block">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">
        On this page
      </p>
      <ol className="mt-3 border-l border-border font-mono text-sm">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-1.5 pl-4 transition-colors duration-200",
                active === h.id
                  ? "border-accent text-accent"
                  : "border-transparent text-muted hover:text-foreground",
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
