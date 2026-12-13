import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ContactEmail } from "@/components/contact/ContactEmail";
import { Dot } from "@/components/ui/Dot";
import { accentLink, mutedLink } from "@/components/ui/styles";
import { profile } from "@/content/data/profile";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";

const onwardLink = cn(mutedLink, "inline-flex min-h-11 items-center");

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "How to reach Shao Stassen.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Section>
      <Container>
        <PageHeader
          annotation="contact"
          title="Contact"
          lede="Email is the fastest way to reach me. Work, a research question, or something on this site."
        />

        <div className="mt-8">
          <ContactEmail />
        </div>

        <p className="mt-8 font-mono text-base">
          <a href={profile.github} className={accentLink}>
            GitHub ↗
          </a>
          <Dot />
          <a href={profile.linkedin} className={accentLink}>
            LinkedIn ↗
          </a>
        </p>

        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          <Link href="/projects" className={onwardLink}>
            projects →
          </Link>
          <Link href="/about" className={onwardLink}>
            about →
          </Link>
        </p>
      </Container>
    </Section>
  );
}
