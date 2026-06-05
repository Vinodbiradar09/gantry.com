import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

import { FinalCta } from "@/components/marketing/cta";
import { Faq } from "@/components/marketing/faq";
import { PlanCard, plans } from "@/components/marketing/pricing-preview";
import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Container } from "@/components/marketing/container";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Pay only when you get paid. Gantry charges a percent of revenue we successfully process — and it scales down as you scale up.",
};

const compareCategories = [
  {
    heading: "Monetization",
    rows: [
      ["Subscriptions, one-time, usage", true, true, true],
      ["Multi-product pricing & coupons", false, true, true],
      ["Connect / multi-seller payouts", false, false, true],
    ],
  },
  {
    heading: "Checkout & methods",
    rows: [
      ["Hosted checkout", true, true, true],
      ["Embeddable & headless", true, true, true],
      ["Multi-currency presentment", false, true, true],
      ["Local methods (SEPA, iDEAL, PIX)", false, true, true],
    ],
  },
  {
    heading: "Operations",
    rows: [
      ["Customer portal", true, true, true],
      ["Audit log & SOC 2 reports", false, true, true],
      ["Sandbox environments", false, true, true],
      ["Custom MSA / DPA", false, false, true],
    ],
  },
  {
    heading: "Support",
    rows: [
      ["Email", true, true, true],
      ["Priority Slack", false, true, true],
      ["24/7 phone & dedicated SE", false, false, true],
      ["99.99% uptime SLA", false, false, true],
    ],
  },
] as const;

export default function PricingPage() {
  return (
    <>
      <section className="relative border-b border-border/60">
        <Container>
          <div className="flex flex-col items-center gap-6 py-24 text-center sm:py-32">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Pricing
            </p>
            <h1 className="font-heading max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-foreground sm:text-6xl">
              Pay only when you get paid.
            </h1>
            <p className="max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
              No platform fees. No monthly minimums on Starter. Gantry takes a
              percentage of revenue we successfully process — and that
              percentage scales down as you scale up.
            </p>
          </div>
        </Container>
      </section>

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {plans.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <SectionHeading
          eyebrow="Compare plans"
          title="Everything in detail."
          description="A row-by-row breakdown of what's included where. If something isn't listed, ask — we'll tell you straight."
        />
        <div className="mt-12 overflow-hidden rounded-xl border border-border bg-surface">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] border-b border-border bg-surface-elevated/50 text-[12px] font-medium text-muted-foreground">
            <div className="px-5 py-3">Feature</div>
            <div className="border-l border-border px-5 py-3">Starter</div>
            <div className="border-l border-border px-5 py-3 text-foreground">
              Growth
            </div>
            <div className="border-l border-border px-5 py-3">Scale</div>
          </div>
          {compareCategories.map((cat) => (
            <div key={cat.heading}>
              <div className="bg-surface-elevated/30 border-y border-border px-5 py-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {cat.heading}
              </div>
              {cat.rows.map((row) => {
                const [label, a, b, c] = row as readonly [
                  string,
                  boolean,
                  boolean,
                  boolean,
                ];
                return (
                  <div
                    key={label}
                    className="grid grid-cols-[1.5fr_1fr_1fr_1fr] border-b border-border text-[13.5px] last:border-b-0"
                  >
                    <div className="px-5 py-3 text-foreground/90">{label}</div>
                    <Cell on={a} />
                    <Cell on={b} highlight />
                    <Cell on={c} />
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div
          id="startups"
          className="mt-12 flex flex-col items-start gap-3 rounded-xl border border-border bg-surface-elevated/50 p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              For startups & open source
            </p>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-foreground/85">
              Open-source projects, students, and pre-seed startups process up
              to $50k/year on Gantry with our fees waived. No paperwork, no
              expiring credits.
            </p>
          </div>
          <Link
            href="/contact?intent=startups"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            Apply →
          </Link>
        </div>
      </Section>

      <Faq />
      <FinalCta />
    </>
  );
}

function Cell({ on, highlight }: { on: boolean; highlight?: boolean }) {
  return (
    <div
      className={[
        "flex items-center border-l border-border px-5 py-3",
        highlight ? "bg-foreground/[0.025]" : "",
      ].join(" ")}
    >
      {on ? (
        <span className="grid size-5 place-items-center rounded-full bg-foreground/15 text-foreground">
          <Check className="size-3" strokeWidth={2.5} />
        </span>
      ) : (
        <span className="size-1 rounded-full bg-muted-foreground/40" />
      )}
    </div>
  );
}
