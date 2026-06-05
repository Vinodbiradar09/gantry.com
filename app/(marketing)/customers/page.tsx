import type { Metadata } from "next";
import { ArrowUpRight, Quote } from "lucide-react";

import { Container } from "@/components/marketing/container";
import { Section } from "@/components/marketing/section";
import { Badge } from "@/components/ui/badge";
import { FinalCta } from "@/components/marketing/cta";

export const metadata: Metadata = {
  title: "Customers",
  description:
    "How modern software teams use Gantry to ship payments faster — and what they're doing with the time they got back.",
};

const customers = [
  {
    company: "Lumen Studio",
    industry: "AI tooling",
    metric: "3x",
    label: "MRR growth post-migration",
    quote:
      "We migrated from Polar to Gantry in a weekend. Tax compliance, dunning, and a checkout that actually converts — we got a year of platform work for free.",
    person: "Sasha Reyes, CTO",
  },
  {
    company: "Mothership AI",
    industry: "Agents platform",
    metric: "$0.03",
    label: "Cost per metered event",
    quote:
      "Gantry is the first metering pipeline I've used that doesn't punish you for streaming millions of events.",
    person: "Jin Park, founding engineer",
  },
  {
    company: "Northpine",
    industry: "Developer tools",
    metric: "60+",
    label: "Tax jurisdictions handled for us",
    quote:
      "Their merchant-of-record posture made our SOC 2 audit boring, which is the highest compliment I can give a payments vendor.",
    person: "Priya Mehta, head of platform",
  },
  {
    company: "Halcyon",
    industry: "Design tools",
    metric: "98%",
    label: "Checkout completion rate",
    quote:
      "Gantry shipped multi-currency, proration, and a customer portal in three weeks. We don't ship that fast on our own product.",
    person: "Eva Lindqvist, VP Engineering",
  },
];

export default function CustomersPage() {
  return (
    <>
      <section className="relative border-b border-border/60">
        <Container>
          <div className="flex flex-col items-start gap-6 py-20 sm:py-28">
            <Badge variant="outline">Customers</Badge>
            <h1 className="font-heading max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-foreground sm:text-6xl">
              The fastest-moving software teams pick Gantry.
            </h1>
            <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              4,200+ teams in 60+ countries, processing $2.4B last year on Gantry.
              Here&apos;s what a few of them shipped because they didn&apos;t
              have to ship payments themselves.
            </p>
          </div>
        </Container>
      </section>

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {customers.map((c) => (
            <article
              key={c.company}
              className="group flex flex-col gap-6 rounded-xl border border-border bg-surface p-7 transition-colors hover:border-foreground/20"
            >
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
                    {c.company}
                  </span>
                  <span className="text-[12px] text-muted-foreground">
                    {c.industry}
                  </span>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>

              <div className="flex items-baseline gap-3 border-y border-border py-5">
                <span className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  {c.metric}
                </span>
                <span className="text-[12.5px] uppercase tracking-[0.18em] text-muted-foreground">
                  {c.label}
                </span>
              </div>

              <Quote
                aria-hidden
                strokeWidth={1.5}
                className="size-5 text-foreground/70"
              />
              <p className="text-pretty text-[15px] leading-relaxed text-foreground/90">
                &ldquo;{c.quote}&rdquo;
              </p>
              <p className="text-[12.5px] text-muted-foreground">{c.person}</p>
            </article>
          ))}
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
