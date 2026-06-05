import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Help us build the payments platform every software company quietly wishes existed.",
};

const perks = [
  {
    title: "Generous equity",
    body: "Every full-time hire gets a meaningful equity grant with a four-year vest and a 10-year option-exercise window.",
  },
  {
    title: "Remote-friendly",
    body: "Hub-and-spoke from SF, Berlin, and Singapore. Async by default, in-person quarterly.",
  },
  {
    title: "Fully covered healthcare",
    body: "Medical, dental, vision, mental health and one annual visit home, fully paid for you and your dependents.",
  },
  {
    title: "Real time off",
    body: "Minimum four weeks of PTO. We close for the last week of December and the first week of July.",
  },
];

const roles = [
  {
    team: "Engineering",
    title: "Senior backend engineer · Payments",
    location: "San Francisco / Remote",
    href: "/careers/payments-eng",
  },
  {
    team: "Engineering",
    title: "Staff engineer · Metering platform",
    location: "Berlin / Remote",
    href: "/careers/metering-eng",
  },
  {
    team: "Engineering",
    title: "Frontend engineer · Customer portal",
    location: "San Francisco / Remote",
    href: "/careers/portal-fe",
  },
  {
    team: "Solutions",
    title: "Solutions engineer · APAC",
    location: "Singapore",
    href: "/careers/se-apac",
  },
  {
    team: "Compliance",
    title: "Tax & compliance lead · EU",
    location: "Berlin",
    href: "/careers/compliance-eu",
  },
  {
    team: "Design",
    title: "Senior product designer",
    location: "San Francisco / Remote",
    href: "/careers/senior-designer",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build payments infrastructure that quietly disappears."
        description="We are 28 people across San Francisco, Berlin and Singapore. We hire for unreasonable engineering quality, taste, and a low tolerance for ambiguity. Comp is in the top quartile and so are our standards."
      >
        <div className="mt-4 flex items-center gap-3 text-[13px] text-muted-foreground">
          <Link
            href="#open-roles"
            className="text-foreground underline-offset-4 hover:underline"
          >
            See open roles ↓
          </Link>
          <span className="text-muted-foreground/40">·</span>
          <Link
            href="/about"
            className="hover:text-foreground"
          >
            About Gantry
          </Link>
        </div>
      </PageHero>

      <Section spacing="default">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          Working at Gantry
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          The deal.
        </h2>
        <div className="mt-12 grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {perks.map((p) => (
            <article
              key={p.title}
              className="flex flex-col p-8 sm:p-10 lg:p-12"
            >
              <h3 className="font-heading text-[1.55rem] font-semibold leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[1.7rem]">
                {p.title}
              </h3>
              <div className="mt-5 h-px w-10 bg-foreground/30" />
              <p className="mt-5 max-w-md text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60" id="open-roles">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Open roles
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              We&apos;re hiring across teams.
            </h2>
          </div>
          <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
            {roles.length} open
          </span>
        </div>

        <ul className="mt-10 divide-y divide-border border-y border-border">
          {roles.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="group grid grid-cols-[100px_1fr_auto_auto] items-center gap-4 px-4 py-5 transition-colors hover:bg-surface-elevated/30 sm:px-6"
              >
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/70">
                  {r.team}
                </span>
                <span className="text-[15px] font-medium text-foreground">
                  {r.title}
                </span>
                <span className="hidden text-[13px] text-muted-foreground sm:inline">
                  {r.location}
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[12.5px] text-muted-foreground">
          Don&apos;t see your role?{" "}
          <a
            href="mailto:careers@gantry.com"
            className="text-foreground underline-offset-4 hover:underline"
          >
            careers@gantry.com
          </a>{" "}
          — we read every email.
        </p>
      </Section>
    </>
  );
}
