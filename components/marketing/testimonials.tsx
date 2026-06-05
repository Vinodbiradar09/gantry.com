import { Quote } from "lucide-react";

import { Section } from "./section";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

type Testimonial = {
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly company: string;
  readonly highlight?: boolean;
};

const testimonials: ReadonlyArray<Testimonial> = [
  {
    quote:
      "We migrated from Polar to Gantry in a weekend. Tax compliance, dunning, and a checkout that actually converts — we got a year of platform work for free.",
    author: "Sasha Reyes",
    role: "CTO",
    company: "Lumen Studio",
    highlight: true,
  },
  {
    quote:
      "Usage billing on Gantry is the first one I've used that doesn't punish you for streaming millions of events. The meters just work.",
    author: "Jin Park",
    role: "Founding engineer",
    company: "Mothership AI",
  },
  {
    quote:
      "Their merchant-of-record posture made our SOC 2 audit boring, which is the highest compliment I can give a payments vendor.",
    author: "Priya Mehta",
    role: "Head of platform",
    company: "Northpine",
  },
  {
    quote:
      "The dashboard is what Stripe's would look like if it had been redesigned this decade. Our finance team finally stopped emailing me CSVs.",
    author: "Daniel Brooks",
    role: "Founder",
    company: "Quartz",
  },
  {
    quote:
      "Gantry shipped multi-currency, proration, and a customer portal in three weeks. We don't ship that fast on our own product.",
    author: "Eva Lindqvist",
    role: "VP Engineering",
    company: "Halcyon",
  },
];

export function Testimonials() {
  return (
    <Section spacing="loose">
      <SectionHeading
        eyebrow="Customers"
        title="Trusted by serious software teams."
        description="The fastest-moving teams in payments don't pick the biggest brand — they pick the platform that gets out of their way."
      />

      <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-6">
        {testimonials.map((t, i) => (
          <article
            key={t.author}
            className={cn(
              "relative flex flex-col gap-5 rounded-xl border border-border bg-surface p-6",
              i === 0
                ? "md:col-span-3 md:row-span-2"
                : i === 1
                  ? "md:col-span-3"
                  : "md:col-span-2",
              t.highlight && "bg-surface-elevated/50",
            )}
          >
            <Quote
              aria-hidden
              className="size-5 text-foreground/70"
              strokeWidth={1.5}
            />
            <p
              className={cn(
                "text-pretty leading-relaxed text-foreground/90",
                t.highlight ? "text-lg" : "text-[14.5px]",
              )}
            >
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
              <span className="grid size-9 place-items-center rounded-full bg-surface-elevated text-[11px] font-semibold text-foreground ring-1 ring-border">
                {t.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-medium text-foreground">
                  {t.author}
                </span>
                <span className="truncate text-[12px] text-muted-foreground">
                  {t.role} · {t.company}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
