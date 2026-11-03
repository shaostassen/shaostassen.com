import type { ReactNode } from "react";

export type Heading = { id: string; text: string };

/** URL-safe id from heading text. Every non-alphanumeric run becomes one `-`. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Plain text of a React subtree: what `slugify` should see for a rendered
 * heading. `## Where it got interesting: \`/tmp\` is not storage` renders a
 * <code> child, so this recurses rather than assuming a string.
 */
export function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (typeof node === "object" && "props" in node) {
    return textOf((node.props as { children?: ReactNode }).children);
  }
  return "";
}

/** Markdown inline syntax a heading may carry, reduced to the text a reader sees. */
function plain(markdown: string): string {
  return markdown.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/`/g, "");
}

function body(mdx: string): string {
  return mdx.replace(/^---\s*\n[\s\S]*?\n---\s*\n/, "");
}

/**
 * Every `##` heading in an MDX source, outside code fences, in order. The
 * table of contents is built from this, and the headings themselves get their
 * ids from the *rendered* text via `slugify(textOf(children))`. Those two
 * paths agree because both reduce to `slugify`; a test pins that they do.
 * A duplicate id would make two anchors collide, so it throws at build time.
 */
export function extractHeadings(mdx: string): Heading[] {
  const out: Heading[] = [];
  const seen = new Set<string>();
  let inFence = false;
  for (const line of body(mdx).split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = plain(m[1]);
    const id = slugify(text);
    if (seen.has(id)) throw new Error(`Duplicate heading id "${id}"`);
    seen.add(id);
    out.push({ id, text });
  }
  return out;
}

/** Whole minutes to read an MDX source at 225 wpm, prose only, never zero. */
export function readingMinutes(mdx: string): number {
  const prose = body(mdx)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ");
  const words = prose.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
  return Math.max(1, Math.ceil(words / 225));
}
