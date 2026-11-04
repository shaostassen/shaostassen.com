import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { Annotation } from "@/components/instrument/Annotation";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { Dot } from "@/components/ui/Dot";
import { Tag } from "@/components/ui/Tag";
import { accentLink, mutedLink } from "@/components/ui/styles";
import { allProjects } from "@/lib/content";
import type { Project } from "@/content/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Coursework",
  description:
    "Course-based engineering work at Cornell: Fast Robots lab reports, Advanced Computer Architecture projects, and more.",
  path: "/coursework",
});

const FAST_ROBOTS_REPORTS =
  "https://shaostassen.github.io/ShaoFastRobots/Fast%20Robots%20Stuff/";

/**
 * A course entry: the related project's own media on top (its cover, or a
 * readout of its headline number), then the course. The media is the same
 * component the project cards use, so a course and its project always show the
 * same picture.
 */
function CourseCard({
  project,
  children,
}: {
  project: Project;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-sm border border-border bg-surface">
      <ProjectMedia project={project} />
      <div className="flex flex-1 flex-col p-6">{children}</div>
    </div>
  );
}

export default async function CourseworkPage() {
  const projects = await allProjects();
  const find = (slug: string) => {
    const project = projects.find((p) => p.slug === slug);
    if (!project) throw new Error(`Coursework needs project "${slug}"`);
    return project;
  };
  const fastRobots = find("fast-robots");
  const spgemm = find("parallel-spgemm");

  return (
    <Section backdrop>
      <Container>
        <PageHeader
          annotation="coursework"
          title="Coursework"
          lede="The course-based side of the school work — lab reports and project series, with links to the full write-ups."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CourseCard project={fastRobots}>
            <Annotation>Cornell ECE 4160 · Spring 2026</Annotation>
            <h2 className="mt-4 font-display text-title">Fast Robots</h2>
            <p className="mt-3 text-muted">
              A semester of building one robot into an autonomous system: a
              differential-drive car on a SparkFun Artemis that grew BLE
              telemetry, PID control, Kalman-filtered sensing, high-speed
              stunts, and grid-based Bayes-filter localization — lab-by-lab,
              each documented with data and video.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag>Kalman filter</Tag>
              <Tag>Bayes localization</Tag>
              <Tag>PID / LQR</Tag>
              <Tag>Embedded C++</Tag>
            </div>
            <p className="mt-auto pt-5 font-mono text-sm">
              <a href={FAST_ROBOTS_REPORTS} className={accentLink}>
                full lab reports ↗
              </a>
              <Dot />
              <Link href="/projects/fast-robots" className={mutedLink}>
                case study →
              </Link>
            </p>
          </CourseCard>

          <CourseCard project={spgemm}>
            <Annotation>Cornell ECE 6750 · Spring 2026</Annotation>
            <h2 className="mt-4 font-display text-title">
              Advanced Computer Architecture
            </h2>
            <p className="mt-3 text-muted">
              A series of performance-engineering projects. First one written
              up: parallel sparse matrix–matrix multiplication at ~21× speedup
              on 32 cores. More from the series are on the way.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag>OpenMP</Tag>
              <Tag>Performance engineering</Tag>
              <Tag>C++</Tag>
            </div>
            <p className="mt-auto pt-5 font-mono text-sm">
              <Link href="/projects/parallel-spgemm" className={accentLink}>
                SpGEMM case study →
              </Link>
            </p>
          </CourseCard>
        </div>
      </Container>
    </Section>
  );
}
