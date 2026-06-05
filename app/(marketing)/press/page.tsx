import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";

import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Press",
  description: "Press kit, founder bios, and media contact for Gantry.",
};

const downloads = [
  { label: "Logo · SVG", href: "/brand/gantry-logo.svg", size: "12 KB" },
  { label: "Logo · PNG (transparent)", href: "/brand/gantry-logo.png", size: "48 KB" },
  { label: "Wordmark · SVG", href: "/brand/gantry-wordmark.svg", size: "8 KB" },
  { label: "Brand guidelines · PDF", href: "/brand/gantry-brand.pdf", size: "2.4 MB" },
  { label: "Founder headshots · ZIP", href: "/brand/founders.zip", size: "18 MB" },
  { label: "Product screenshots · ZIP", href: "/brand/screenshots.zip", size: "32 MB" },
];

const facts = [
  { label: "Founded", value: "2023" },
  { label: "Headquarters", value: "San Francisco, USA" },
  { label: "Employees", value: "28" },
  { label: "Funding", value: "Series A · $42M" },
  { label: "Customers", value: "4,200+ in 60+ countries" },
  { label: "GMV processed", value: "$2.4B (trailing 12 months)" },
];

export default function PressPage() {
  return (
    <>
      <PageHero
        eyebrow="Press"
        title="Press kit & company facts."
        description="Everything a journalist, analyst, or partner usually asks for — assets, fast facts, founder availability. Email press@gantry.com for anything else."
      />

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Fast facts
            </p>
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              The numbers.
            </h2>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              Up-to-date as of the last quarter. Verified by our finance team
              before any release goes out.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2">
            {facts.map((f) => (
              <li
                key={f.label}
                className="flex flex-col gap-1 border-b border-border/60 py-4 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/70">
                  {f.label}
                </p>
                <p className="font-heading text-lg font-semibold tracking-[-0.01em] text-foreground">
                  {f.value}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          Downloads
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          Brand assets.
        </h2>
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {downloads.map((d) => (
            <li key={d.href}>
              <a
                href={d.href}
                className="group grid grid-cols-[1fr_auto_auto] items-center gap-4 px-4 py-5 transition-colors hover:bg-surface-elevated/30 sm:px-6"
              >
                <span className="text-[15px] font-medium text-foreground">
                  {d.label}
                </span>
                <span className="font-mono text-[11.5px] text-muted-foreground/70">
                  {d.size}
                </span>
                <Download className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="flex flex-col items-start gap-3 rounded-xl border border-border bg-surface-elevated/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[13.5px] font-medium text-foreground">
              Need an interview, quote, or briefing?
            </p>
            <p className="text-[13px] text-muted-foreground">
              Our founders are available within 48 hours for credible outlets.
            </p>
          </div>
          <a
            href="mailto:press@gantry.com"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            press@gantry.com
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </Section>
    </>
  );
}
