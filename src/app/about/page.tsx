import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { Annotation } from "@/components/instrument/Annotation";
import { WaveDivider } from "@/components/instrument/WaveDivider";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import { Card } from "@/components/ui/Card";
import { Prose } from "@/components/ui/Prose";
import { accentLink, focusRing } from "@/components/ui/styles";
import { Timeline } from "@/components/ui/Timeline";
import { Plate } from "@/components/photo/Plate";
import { education } from "@/content/data/education";
import { experience } from "@/content/data/experience";
import { skillGroups } from "@/content/data/skills";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";

const proofLink = cn(
  "flex h-full min-h-11 w-full flex-col items-start justify-center gap-2 rounded-sm font-mono text-sm",
  focusRing,
);

/** Same underline as `accentLink`; foreground so accent stays on the number. */
const claimLink = cn(accentLink, "w-fit text-foreground");

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Cornell computer science graduate working across embedded systems, controls, ML/CV, and systems/HPC.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Section>
      <PersonJsonLd />
      <Container>
        <PageHeader
          annotation="about"
          title="About"
          lede="The short version, then the evidence — what I work in, where I have worked, and what I studied."
        />

        <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-3">
          <li className="min-w-0">
            <Link href="/projects/parallel-spgemm" className={proofLink}>
              <span className="text-muted">speedup</span>
              <span className={cn(accentLink, "w-fit")}>~21× on 32 cores</span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/projects/fast-robots" className={proofLink}>
              <span className="text-muted">Fast Robots</span>
              <span className={claimLink}>past sensor latency</span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link
              href="/projects/huey-autonomous-combat-robot"
              className={proofLink}
            >
              <span className="text-muted">3&nbsp;lb combat robot</span>
              <span className={claimLink}>led the autonomy subteam</span>
            </Link>
          </li>
        </ul>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:order-2">
            <Plate
              slug="portrait-formal"
              fig="00"
              caption="Cornell Computer Science, Class of 2026."
              sizes="(min-width: 1024px) 32vw, 100vw"
              aspect="4 / 5"
              priority
            />
          </div>
          <div className="lg:col-span-8 lg:order-1">
            <Prose>
              <p>
                I&apos;m Shao — an engineer who likes the layer where software
                has to answer to physics. I studied computer science at Cornell
                (Class of 2026, with minors in electrical and computer
                engineering and business), where my favorite work involved
                making real hardware do difficult things: a differential-drive
                robot that Kalman-filters its way past its own sensor latency,
                the autonomous side of a 3&nbsp;lb combat robot — I led the
                autonomy subteam at Cornell Combat Robotics — and a
                sparse-matrix kernel pushed to ~21× speedup on 32 cores.
              </p>
              <p>
                From Fall 2024 through Spring 2026 I was an undergraduate
                researcher in Cornell&apos;s EmPRISE Lab, working on
                vision-language models and diffusion models for robot learning.
                Today I write embedded software for medical devices at
                Smith&nbsp;&amp;&nbsp;Nephew (IEC 62304, MicroBlaze soft-core
                FPGAs) and run a personal Ryzen 9 9950X Linux server and a
                Jetson Orin Nano on a Tailscale mesh, where in-progress projects
                like SpeechLens — a fully local speech-analysis pipeline — get
                built and benchmarked.
              </p>
              <p>
                This site is one of those projects: static, fast, and{" "}
                <a href="https://github.com/shaostassen/shaostassen.com">
                  built in the open
                </a>{" "}
                — the repo is part of the portfolio.
              </p>
            </Prose>
          </div>
        </div>

        <WaveDivider variant="sine" />

        <Annotation>skills</Annotation>
        <h2 className="mt-4 font-display text-title">What I work in</h2>
        <p className="mt-2 font-mono text-sm text-muted">
          each item is backed by a project or role — links go to the evidence
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {skillGroups.map((g) => (
            <Card key={g.group} framed>
              <h3 className="font-display text-subtitle font-semibold">
                {g.group}
              </h3>
              <ul className="mt-3 space-y-2 font-mono text-sm">
                {g.items.map((item) => (
                  <li key={item.name} className="text-muted">
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="text-foreground underline underline-offset-4 transition-colors hover:text-accent"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      item.name
                    )}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <Annotation className="mt-16">experience</Annotation>
        <h2 className="mt-4 font-display text-title">Experience</h2>
        <Timeline
          className="mt-6"
          entries={experience.map((e) => ({
            heading: e.company,
            subheading: e.title,
            dates: e.end ? `${e.start} — ${e.end}` : `${e.start} — present`,
            items: e.bullets,
          }))}
        />

        <Annotation className="mt-16">education</Annotation>
        <h2 className="mt-4 font-display text-title">Education</h2>
        <Timeline
          className="mt-6"
          entries={education.map((e) => ({
            heading: e.school,
            subheading: e.credential,
            dates: e.end,
            items: e.details,
          }))}
        />

        <p className="mt-12 font-mono text-sm text-muted">
          <Link href="/projects" className={accentLink}>
            see the projects →
          </Link>
        </p>
      </Container>
    </Section>
  );
}
