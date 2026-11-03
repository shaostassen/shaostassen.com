import { allNotes } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Written once at build time: the site is a static export.
export const dynamic = "force-static";

const escape = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** RSS 2.0 for the notes, newest first. */
export async function GET() {
  const notes = await allNotes();
  const items = notes
    .map((n) => {
      const url = `${SITE_URL}/notes/${n.slug}`;
      return [
        "    <item>",
        `      <title>${escape(n.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${new Date(`${n.date}T12:00:00Z`).toUTCString()}</pubDate>`,
        `      <description>${escape(n.summary)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(SITE_NAME)} — Notes</title>
    <link>${SITE_URL}/notes</link>
    <description>Short write-ups of things that surprised me while building.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
