import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { PidLab } from "@/components/demo/PidLab";
import { Annotation } from "@/components/instrument/Annotation";
import { WaveDivider } from "@/components/instrument/WaveDivider";
import { Photo } from "@/components/photo/Photo";
import { Plate } from "@/components/photo/Plate";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import { Dot } from "@/components/ui/Dot";
import { accentLink, mutedLink } from "@/components/ui/styles";
import { leadSlugs } from "@/content/data/home";
import { now } from "@/content/data/now";
import { profile } from "@/content/data/profile";
import { allNotes, allProjects } from "@/lib/content";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ path: "/" });

export default async function Home() {
  const all = await allProjects();
  const latestNotes = (await allNotes()).slice(0, 3);
  const lead = leadSlugs.map((slug) => {
    const project = all.find((p) => p.slug === slug);
    if (!project) {
      throw new Error(
        `Home lead "${slug}" is not a project — fix src/content/data/home.ts`,
      );
    }
    return project;
  });
  const rest = all.filter(
    (p) => p.featured && !(leadSlugs as readonly string[]).includes(p.slug),
  );

  return (
    <div>
      <PersonJsonLd />

      <Section className="overflow-hidden">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <PageHeader
                title="Shao Stassen"
                size="hero"
                lede="I work where software meets hardware — control loops on microcontrollers, autonomous robots, and the ML systems that let them see."
              />
              <p className="animate-fade-up mt-6 max-w-xl leading-relaxed [animation-delay:120ms]">
                Cornell Computer Science, Class of 2026, with minors in ECE and
                business. I led the autonomy subteam at Cornell Combat Robotics,
                researched vision-language and diffusion models for robot
                learning in the EmPRISE Lab, and now write embedded software for
                medical devices at Smith&nbsp;&amp;&nbsp;Nephew.
              </p>
              <p className="animate-fade-up mt-4 font-mono text-sm text-muted [animation-delay:140ms]">
                <span className="text-foreground">now</span>
                <span aria-hidden="true"> → </span>
                <Link href={now.href} className={accentLink}>
                  {now.text}
                </Link>
                <span className="ml-2 text-xs">updated {now.updated}</span>
              </p>
              <p className="animate-fade-up mt-8 font-mono text-base text-muted [animation-delay:160ms]">
                <a href={profile.github} className={accentLink}>
                  GitHub ↗
                </a>
                <Dot />
                <a href={profile.linkedin} className={accentLink}>
                  LinkedIn ↗
                </a>
                <Dot />
                <Link href="/notes" className={mutedLink}>
                  notes →
                </Link>
                <Dot />
                <Link href="/contact" className={mutedLink}>
                  contact →
                </Link>
              </p>
            </div>

            <div className="animate-fade-up max-w-56 lg:col-span-5 lg:max-w-none [animation-delay:120ms]">
              <Plate
                slug="portrait-crc"
                fig="00"
                caption="Autonomy subteam lead, Cornell Combat Robotics."
                sizes="(min-width: 1024px) 40vw, 90vw"
                aspect="4 / 5"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Container>
        <WaveDivider variant="step" className="my-0" />
      </Container>

      <Section className="pt-10 sm:pt-12">
        <Container>
          <div className="animate-fade-up [animation-delay:240ms]">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
              <div>
                <Annotation>selected work</Annotation>
                <h2 className="mt-4 font-display text-title">
                  Things I have built
                </h2>
              </div>
              <Link
                href="/projects"
                className={cn(accentLink, "font-mono text-sm")}
              >
                all projects →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="md:col-span-2">
                <ProjectCard project={lead[0]} variant="feature" />
              </div>
              {lead.slice(1).map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>

            <div className="reveal mt-16">
              <Annotation>more work</Annotation>
              <div className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => (
                  <ProjectRow key={p.slug} project={p} />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div>
              <Annotation>notes</Annotation>
              <h2 className="mt-4 font-display text-title">Latest notes</h2>
            </div>
            <Link href="/notes" className={cn(accentLink, "font-mono text-sm")}>
              all notes →
            </Link>
          </div>
          <ol className="reveal mt-6 max-w-3xl divide-y divide-border border-y border-border">
            {latestNotes.map((n) => (
              <li key={n.slug}>
                <Link
                  href={`/notes/${n.slug}`}
                  className="group grid gap-x-6 gap-y-1 py-4 transition-colors duration-200 hover:bg-surface sm:grid-cols-[7rem_1fr]"
                >
                  <time
                    dateTime={n.date}
                    className="font-mono text-xs text-muted sm:pt-1"
                  >
                    {n.date}
                  </time>
                  <span className="font-display text-subtitle font-semibold group-hover:text-accent">
                    {n.title}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="band">
        <Container>
          <Annotation>try it</Annotation>
          <h2 className="mt-4 font-display text-title">Tune a control loop</h2>
          <p className="mt-2 max-w-2xl text-muted">
            The problem behind the robot work: a step response, an actuator that
            saturates, and the trade between overshoot and steady-state error.
            The plant is a generic first-order lag, not the robot&apos;s
            measured dynamics —{" "}
            <Link href="/projects/fast-robots" className={accentLink}>
              the full write-up
            </Link>{" "}
            says so too.
          </p>
          <div className="reveal mt-6 max-w-3xl">
            <PidLab />
          </div>
        </Container>
      </Section>

      {/* Full-bleed band. Below the fold, so it loads lazily and the photo
          gets to be genuinely visible instead of a ghost behind the hero. */}
      <section className="relative isolate mt-8 overflow-hidden">
        <div className="relative h-[42vh] min-h-[300px] w-full">
          <Photo
            slug="field-alaska"
            sizes="100vw"
            maxWidth={1280}
            className="[object-position:50%_38%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-background/25"
          />
          <div className="absolute inset-x-0 bottom-0">
            <Container className="pb-8">
              <Annotation>field log</Annotation>
              <h2 className="mt-4 font-display text-title">
                Plates from the notebook
              </h2>
            </Container>
          </div>
        </div>
      </section>

      <Section className="pt-8">
        <Container>
          <p className="max-w-2xl text-muted">
            Evidence, mostly. Some of it is lab work; some of it is just where I
            happened to be standing.
          </p>
          <div className="reveal mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-8">
            <Plate
              slug="robot-traces"
              fig="01"
              caption="Live ToF and IMU traces streaming over BLE — the raw input the Kalman filter has to make sense of."
              aspect="4 / 3"
              maxWidth={640}
            />
            <Plate
              slug="print-keychains"
              fig="02"
              caption="Multi-colour 3D prints. Small parts, many filament changes."
              aspect="4 / 3"
              maxWidth={640}
            />
            <Plate
              slug="robodog-team"
              fig="03"
              caption="Microcontroller course final project: a walking quadruped, built with teammates."
              aspect="4 / 3"
              maxWidth={640}
            />
            <Plate
              slug="field-waterfall"
              fig="04"
              caption="Multnomah Falls, Oregon. Not everything is a control loop."
              aspect="4 / 3"
              maxWidth={640}
            />
          </div>
        </Container>
      </Section>
    </div>
  );
}
