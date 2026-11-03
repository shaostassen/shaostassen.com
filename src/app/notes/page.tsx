import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { accentLink } from "@/components/ui/styles";
import { allNotes } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Notes",
  description:
    "Short write-ups of things that surprised me while building: measurement mistakes, wrong assumptions, and what the data said instead.",
  path: "/notes",
});

export default async function NotesPage() {
  const notes = await allNotes();
  return (
    <Section backdrop>
      <Container>
        <PageHeader
          annotation="notes"
          title="Notes"
          lede="Short write-ups of things that surprised me while building. Each one comes from a project and says which."
        />
        <p className="mt-6 font-mono text-sm text-muted">
          <a href="/feed.xml" className={accentLink}>
            rss ↗
          </a>
        </p>

        <ol className="mt-10 max-w-3xl divide-y divide-border border-y border-border">
          {notes.map((n) => (
            <li key={n.slug}>
              <Link
                href={`/notes/${n.slug}`}
                className="group block py-6 transition-colors duration-200 hover:bg-surface"
              >
                <p className="font-mono text-xs text-muted">
                  <time dateTime={n.date}>{n.date}</time>
                </p>
                <h2 className="mt-2 font-display text-title font-semibold group-hover:text-accent">
                  {n.title}
                </h2>
                <p className="mt-2 leading-relaxed text-muted">{n.summary}</p>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
