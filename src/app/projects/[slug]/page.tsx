import type { Metadata } from "next";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { WaveDivider } from "@/components/instrument/WaveDivider";
import { Plate } from "@/components/photo/Plate";
import { PidLab } from "@/components/demo/PidLab";
import { FaultMap } from "@/components/faultlab/FaultMap";
import { AtAGlance } from "@/components/projects/AtAGlance";
import { H2 } from "@/components/ui/MdxHeading";
import { Prose } from "@/components/ui/Prose";
import { mutedLink } from "@/components/ui/styles";
import { projectSchema, type Project } from "@/content/schema";
import { caseStudyProjects, projectSource } from "@/lib/content";
import { cn } from "@/lib/cn";
import { extractHeadings, readingMinutes } from "@/lib/headings";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  // Only projects with a write-up get a route — listing-only entries must
  // not resolve to an empty page.
  return (await caseStudyProjects()).map((p) => ({ slug: p.slug }));
}

// Interactive pieces a case study may place in its own body. Kept to an
// explicit allow-list rather than a generic escape hatch: content should
// only be able to reach components that were built for it.
const mdxComponents = { PidLab, FaultMap, h2: H2 };

// Compile + validate. Zod throwing here fails the build — invalid
// frontmatter must never ship.
async function loadProject(slug: string) {
  const { content, frontmatter } = await compileMDX<Record<string, unknown>>({
    source: projectSource(slug),
    options: { parseFrontmatter: true },
    components: mdxComponents,
  });
  const project: Project = projectSchema.parse(frontmatter);
  if (project.slug !== slug) {
    throw new Error(
      `Frontmatter slug "${project.slug}" does not match filename "${slug}"`,
    );
  }
  return { content, project };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { project } = await loadProject((await params).slug);
  return pageMetadata({
    title: project.title,
    description: project.oneLiner,
    path: `/projects/${project.slug}`,
    type: "article",
    // this segment has its own opengraph-image.tsx
    hasOwnOgImage: true,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { content, project } = await loadProject((await params).slug);
  const projects = await caseStudyProjects();
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  const meta = [project.org, project.timeframe, project.role]
    .filter(Boolean)
    .join(" · ");

  const source = projectSource(project.slug);
  const headings = extractHeadings(source);
  // The gallery section is rendered by this page, not the MDX, so it joins
  // the contents list by hand.
  if (project.gallery && project.gallery.length > 0) {
    headings.push({ id: "plates", text: "Plates" });
  }
  const minutes = readingMinutes(source);
  // The cover opens the page unless the body already opens with a video: four
  // of the covers are the same frame as that video's poster, and showing both
  // is the same picture twice.
  const topCover =
    project.cover && !/<video\b/.test(source) ? project.cover : undefined;

  return (
    <Section backdrop>
      <Container>
        <p className="mb-8 font-mono text-sm">
          <Link href="/" className={mutedLink}>
            ← home
          </Link>
        </p>

        {/* One grid for every width. Below xl it is a single column (header,
            glance, body); from xl the glance + contents column moves beside
            the body and sticks. Same elements either way, never duplicated. */}
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-x-16">
          <PageHeader
            className="max-w-2xl xl:col-span-2"
            meta={
              <>
                {meta}
                {project.status === "in-progress" && (
                  <span className="text-accent"> · in progress</span>
                )}
              </>
            }
            title={project.title}
            lede={project.oneLiner}
          />

          <WaveDivider variant="step" className="xl:col-span-2" />

          {topCover && (
            <figure className="min-w-0 xl:col-start-1 xl:row-start-3">
              <div className="brackets relative overflow-hidden rounded-sm border border-border bg-surface">
                {/* Plain <img>, as on the cards. Here the image stands alone, so
                    it keeps its real alt text; on a card it is decorative. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={topCover.src}
                  alt={topCover.alt}
                  width={1120}
                  height={630}
                  loading="eager"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
              </div>
            </figure>
          )}

          <div
            className={cn(
              "xl:sticky xl:top-24 xl:col-start-2 xl:row-start-3 xl:self-start",
              topCover && "mt-10 xl:row-span-2 xl:mt-0",
            )}
          >
            <AtAGlance
              project={project}
              minutes={minutes}
              headings={headings}
            />
          </div>

          <div
            className={cn(
              "mt-12 min-w-0 xl:col-start-1 xl:mt-0",
              topCover ? "xl:row-start-4 xl:pt-12" : "xl:row-start-3",
            )}
          >
            <Prose>{content}</Prose>

            {project.gallery && project.gallery.length > 0 && (
              <section aria-labelledby="plates" className="mt-16">
                <h2
                  id="plates"
                  className="scroll-mt-24 font-display text-title"
                >
                  Plates
                </h2>
                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8">
                  {project.gallery.map((item, i) => (
                    <Plate
                      key={item.slug}
                      slug={item.slug}
                      fig={String(i + 1).padStart(2, "0")}
                      caption={item.caption}
                      aspect="4 / 3"
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        <nav
          aria-label="More projects"
          className="mt-16 flex items-center justify-between gap-6 border-t border-border pt-8 font-mono text-sm"
        >
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className={cn("max-w-[45%] truncate", mutedLink)}
            >
              ← {prev.title}
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className={cn("max-w-[45%] truncate", mutedLink)}
            >
              {next.title} →
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
        </nav>
      </Container>
    </Section>
  );
}
