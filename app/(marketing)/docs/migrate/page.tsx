import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Migration guide",
  description:
    "Move from Stripe, Polar.sh, or Lemon Squeezy to Gantry in a weekend.",
};

const sources = [
  {
    name: "Stripe",
    href: "/compare/stripe",
    note: "Importer covers customers, payment methods, products, prices, subscriptions, invoice history, and webhook destinations.",
  },
  {
    name: "Polar.sh",
    href: "/compare/polar",
    note: "Importer covers customers, products, subscriptions, downloads/license keys, and benefit grants.",
  },
  {
    name: "Lemon Squeezy",
    href: "/compare/lemonsqueezy",
    note: "Importer covers stores, products, variants, subscriptions, license keys and one-time orders.",
  },
];

const steps = [
  {
    n: "01",
    title: "Sandbox dry run",
    body: "Spin up a Gantry sandbox account, run our import script against your existing dataset. Nothing is migrated for real — you get a complete diff and a list of edge cases.",
  },
  {
    n: "02",
    title: "Solutions review",
    body: "We pair you with a solutions engineer who walks the diff with you, flags anything unusual (custom contracts, special-case proration, partial refunds) and writes a migration plan.",
  },
  {
    n: "03",
    title: "Live cutover",
    body: "We cut webhook destinations, payment-instrument tokens, and recurring schedules over to Gantry. Customers experience zero outage; their next charge runs on Gantry.",
  },
  {
    n: "04",
    title: "Wind-down",
    body: "Your previous provider keeps history for the legal retention period. Gantry takes over filing, payouts, and customer support from the cutover date.",
  },
];

export default function MigratePage() {
  return (
    <>
      <PageHero
        eyebrow="Migration guide"
        title="From any merchant of record to Gantry — in a weekend."
        description="We've migrated hundreds of teams from Stripe, Polar, and Lemon Squeezy. The path below is the same one our solutions engineers walk every customer through. Most teams complete it in a single afternoon."
        size="compact"
      >
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/contact?intent=migrate"
            className="inline-flex items-center gap-1 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Talk to migrations →
          </Link>
          <a
            href="https://github.com/gantry/migrate"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            Migration scripts on GitHub
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </PageHero>

      <Section spacing="default">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          Supported sources
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          We import from these.
        </h2>
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {sources.map((s) => (
            <li key={s.name}>
              <Link
                href={s.href}
                className="group grid grid-cols-1 gap-2 px-4 py-5 transition-colors hover:bg-surface-elevated/30 sm:grid-cols-[200px_1fr_auto] sm:items-center sm:gap-6 sm:px-6"
              >
                <span className="font-heading text-[15px] font-semibold tracking-[-0.005em] text-foreground">
                  {s.name}
                </span>
                <span className="text-[14px] leading-relaxed text-muted-foreground">
                  {s.note}
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          The path
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          Four steps from your old MoR to Gantry.
        </h2>
        <div className="mt-12 grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {steps.map((s) => (
            <article
              key={s.n}
              className="flex flex-col gap-4 p-8 sm:p-10 lg:p-12"
            >
              <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
                Step {s.n}
              </p>
              <h3 className="font-heading text-[1.55rem] font-semibold leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[1.7rem]">
                {s.title}
              </h3>
              <div className="h-px w-10 bg-foreground/30" />
              <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
