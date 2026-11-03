import type { ReactNode } from "react";
import { slugify, textOf } from "@/lib/headings";

/**
 * `##` in MDX, with an id so the case-study contents list and in-page links
 * have somewhere to land. `scroll-mt-24` clears the sticky nav. Styling stays
 * in `.prose`, so the visible heading is unchanged.
 */
export function H2({ children }: { children?: ReactNode }) {
  return (
    <h2 id={slugify(textOf(children))} className="scroll-mt-24">
      {children}
    </h2>
  );
}
