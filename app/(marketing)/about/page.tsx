import type { Metadata } from "next";
import Link from "next/link";

import { FinalCta } from "@/components/marketing/cta";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Gantry builds the payments platform we wish existed when we were shipping software ourselves.",
};

const principles = [
  {
    title: "Boring is a feature",
    body: "Payments is the wrong place to be clever. Our defaults are conservative, our behaviour is predictable, our APIs are versioned. Surprises live elsewhere.",
  },
  {
    title: "Engineering quality is a moat",
    body: "Strict types end-to-end, idempotent everything, signed everything, retries that don't pile on. We treat our SDKs the way you treat your own production code.",
  },
  {
    title: "Be the seller of record",
    body: "Tax registration, fraud liability, dunning, disputes, audits — we take all of it on so the team using Gantry can stay in product.",
  },
  {
    title: "Show, don't pitch",
    body: "Sandbox is real. Docs are real. Pricing is the price. Every claim on this site corresponds to something we'd happily demo on a call.",
  },
];

const investors = [
  "Sequoia",
  "Index Ventures",
  "Founders Fund",
  "Accel",
  "South Park Commons",
  "Operator angels: founders of Stripe, Plaid, Linear",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="The payments platform we wish existed."
        description="Gantry was started in 2023 by a small team that had spent the previous decade wiring Stripe, Polar, and Lemon Squeezy into other people's software. We kept hitting the same walls. Gantry is the platform we'd have built ourselves, if we'd had the time."
      />

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Mission
            </p>
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              Payments shouldn&apos;t cost you a quarter of your engineering team.
            </h2>
          </div>
          <div className="flex flex-col gap-4 text-[15px] leading-relaxed text-muted-foreground">
            <p>
              Every software company eventually builds the same five things:
              subscriptions, usage billing, seats, a customer portal, and a
              tax operation. Doing it well takes a year. Doing it badly costs
              more than that in support load and missed revenue.
            </p>
            <p>
              Gantry collapses that work into one platform you drop in once
              and never have to revisit. Our customers ship features instead.
            </p>
          </div>
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          Principles
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          How we build.
        </h2>
        <div className="mt-12 grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {principles.map((p) => (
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

      <Section spacing="default" className="border-t border-border/60">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Backers
            </p>
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              Backed by investors who&apos;ve shipped before.
            </h2>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              Gantry is a Series A company headquartered in San Francisco
              with operations in Berlin and Singapore. Our cap table is
              majority-employee.
            </p>
            <p className="text-[13px]">
              <Link
                href="/careers"
                className="text-foreground underline-offset-4 hover:underline"
              >
                Open roles →
              </Link>
            </p>
          </div>
          <ul className="flex flex-col gap-3">
            {investors.map((i) => (
              <li
                key={i}
                className="flex items-center gap-3 border-b border-border/60 pb-3 text-[15px] text-foreground/85 last:border-b-0"
              >
                <span className="size-1 rounded-full bg-foreground/40" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
