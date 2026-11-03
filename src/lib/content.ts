import fs from "node:fs";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";
import {
  noteSchema,
  projectSchema,
  type Note,
  type Project,
} from "@/content/schema";

const PROJECTS_DIR = path.join(process.cwd(), "src/content/projects");
const NOTES_DIR = path.join(process.cwd(), "src/content/notes");

/** Slugs of every project entry (one .mdx per project, page or not). */
export function projectSlugs(): string[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
    .sort();
}

export function projectSource(slug: string): string {
  return fs.readFileSync(path.join(PROJECTS_DIR, `${slug}.mdx`), "utf8");
}

/**
 * Every project's validated frontmatter, featured first then by title.
 * Build-time only; Zod failures fail the build by design.
 */
export async function allProjects(): Promise<Project[]> {
  const projects = await Promise.all(
    projectSlugs().map(async (slug) => {
      const { frontmatter } = await compileMDX<Record<string, unknown>>({
        source: projectSource(slug),
        options: { parseFrontmatter: true },
      });
      const project = projectSchema.parse(frontmatter);
      if (project.slug !== slug) {
        throw new Error(
          `Frontmatter slug "${project.slug}" does not match filename "${slug}"`,
        );
      }
      return project;
    }),
  );
  return projects.sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title),
  );
}

/** Projects that have a written case study, i.e. a detail route. */
export async function caseStudyProjects(): Promise<Project[]> {
  return (await allProjects()).filter((p) => p.caseStudy);
}

/** Slugs of every note (one .mdx per note). */
export function noteSlugs(): string[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  return fs
    .readdirSync(NOTES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
    .sort();
}

export function noteSource(slug: string): string {
  return fs.readFileSync(path.join(NOTES_DIR, `${slug}.mdx`), "utf8");
}

/** Validate one note's frontmatter. Zod failures fail the build, as for projects. */
export function parseNote(slug: string, frontmatter: unknown): Note {
  const note = noteSchema.parse(frontmatter);
  if (note.slug !== slug) {
    throw new Error(
      `Note frontmatter slug "${note.slug}" does not match filename "${slug}"`,
    );
  }
  if (note.project && !projectSlugs().includes(note.project)) {
    throw new Error(
      `Note "${slug}" names project "${note.project}", which does not exist`,
    );
  }
  return note;
}

/** Every note's validated frontmatter, newest first. */
export async function allNotes(): Promise<Note[]> {
  const notes = await Promise.all(
    noteSlugs().map(async (slug) => {
      const { frontmatter } = await compileMDX<Record<string, unknown>>({
        source: noteSource(slug),
        options: { parseFrontmatter: true },
      });
      return parseNote(slug, frontmatter);
    }),
  );
  return notes.sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
  );
}
