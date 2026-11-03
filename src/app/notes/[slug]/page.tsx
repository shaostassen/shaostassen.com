import type { Metadata } from "next";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { H2 } from "@/components/ui/MdxHeading";
import { Prose } from "@/components/ui/Prose";
import { accentLink, mutedLink } from "@/components/ui/styles";
import { allNotes, noteSource, parseNote } from "@/lib/content";
import { readingMinutes } from "@/lib/headings";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await allNotes()).map((n) => ({ slug: n.slug }));
}

async function loadNote(slug: string) {
  const { content, frontmatter } = await compileMDX<Record<string, unknown>>({
    source: noteSource(slug),
    options: { parseFrontmatter: true },
    components: { h2: H2 },
  });
  return { content, note: parseNote(slug, frontmatter) };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { note } = await loadNote((await params).slug);
  return pageMetadata({
    title: note.title,
    description: note.summary,
    path: `/notes/${note.slug}`,
    type: "article",
  });
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const { content, note } = await loadNote(slug);
  const notes = await allNotes();
  const index = notes.findIndex((n) => n.slug === note.slug);
  // The list is newest first, so the "newer" neighbour sits before it.
  const newer = index > 0 ? notes[index - 1] : undefined;
  const older = index < notes.length - 1 ? notes[index + 1] : undefined;
  const minutes = readingMinutes(noteSource(slug));

  return (
    <Section backdrop>
      <Container>
        <p className="mb-8 font-mono text-sm">
          <Link href="/notes" className={mutedLink}>
            ← notes
          </Link>
        </p>

        <PageHeader
          className="max-w-2xl"
          meta={
            <>
              <time dateTime={note.date}>{note.date}</time> · {minutes} min read
            </>
          }
          title={note.title}
          lede={note.summary}
        />

        <div className="mt-12">
          <Prose>{content}</Prose>
        </div>

        {note.project && (
          <p className="mt-12 font-mono text-sm">
            <Link href={`/projects/${note.project}`} className={accentLink}>
              the full case study →
            </Link>
          </p>
        )}

        <nav
          aria-label="More notes"
          className="mt-16 flex items-center justify-between gap-6 border-t border-border pt-8 font-mono text-sm"
        >
          {newer ? (
            <Link
              href={`/notes/${newer.slug}`}
              className={`max-w-[45%] truncate ${mutedLink}`}
            >
              ← {newer.title}
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
          {older ? (
            <Link
              href={`/notes/${older.slug}`}
              className={`max-w-[45%] truncate ${mutedLink}`}
            >
              {older.title} →
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
        </nav>
      </Container>
    </Section>
  );
}
