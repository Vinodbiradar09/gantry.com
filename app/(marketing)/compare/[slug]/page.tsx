import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, Minus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FinalCta } from "@/components/marketing/cta";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import {
  comparisons,
  getComparisonBySlug,
  type CompareCellValue,
} from "@/lib/compare";

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (!comparison) return { title: "Compare" };
  return {
    title: `Gantry vs ${comparison.competitor}`,
    description: comparison.description,
  };
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (!comparison) notFound();

  return (
    <>
      <PageHero
        eyebrow={comparison.eyebrow}
        title={comparison.title}
        description={comparison.description}
      >
        <div className="mt-4 flex flex-col items-start gap-2.5 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-foreground text-background hover:bg-foreground/90"
          >
            <a href={siteConfig.links.appSignup}>
              Switch to Gantry <ArrowRight />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/docs/migrate">Migration guide</Link>
          </Button>
        </div>
      </PageHero>

      <Section spacing="loose">
        <SectionHeading
          eyebrow={`Why teams switch from ${comparison.competitor}`}
          title="Three reasons it's worth a weekend."
          description={`The handful of capabilities ${comparison.competitor} doesn't ship today that customers tell us made the migration pay for itself.`}
        />
        <div className="mt-12 grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {comparison.summary.map((s) => (
            <article
              key={s.title}
              className="flex flex-col p-8 sm:p-10 lg:p-12"
            >
              <h3 className="font-heading text-[1.55rem] font-semibold leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[1.7rem]">
                {s.title}
              </h3>
              <div className="mt-5 h-px w-10 bg-foreground/30" />
              <p className="mt-5 max-w-sm text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <SectionHeading
          eyebrow="Side-by-side"
          title={`Gantry vs ${comparison.competitor}, line by line.`}
          description="A row-by-row look at where each platform sits today. Spotted something off? Open a PR — this table lives in our repo."
        />

        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-surface">
          <div className="grid grid-cols-[1.6fr_1fr_1fr] border-b border-border bg-surface-elevated/50 text-[12px] font-medium text-muted-foreground">
            <div className="px-5 py-3">Capability</div>
            <div className="border-l border-border px-5 py-3 text-foreground">
              Gantry
            </div>
            <div className="border-l border-border px-5 py-3">
              {comparison.competitor}
            </div>
          </div>
          <div className="divide-y divide-border">
            {comparison.rows.map((r) => (
              <div
                key={r.capability}
                className="grid grid-cols-[1.6fr_1fr_1fr] text-[13.5px]"
              >
                <div className="px-5 py-3.5 text-foreground/90">
                  {r.capability}
                </div>
                <CompareCell value={r.gantry} highlight />
                <CompareCell value={r.other} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 rounded-xl border border-border bg-surface-elevated/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Migration in a weekend
            </p>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-foreground/85">
              Our solutions team will run the {comparison.competitor} migration
              with you — importer scripts, webhook re-routing, customer
              communications, the lot.
            </p>
          </div>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact?intent=migrate">Talk to migrations</Link>
          </Button>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}

function CompareCell({
  value,
  highlight,
}: {
  value: CompareCellValue;
  highlight?: boolean;
}) {
  const isLiteral = value !== "yes" && value !== "no" && value !== "partial";
  return (
    <div
      className={cn(
        "flex items-center gap-2 border-l border-border px-5 py-3.5",
        highlight && "bg-foreground/[0.025]",
      )}
    >
      {isLiteral ? (
        <span className="font-mono text-[12.5px] text-foreground/90">
          {value}
        </span>
      ) : value === "yes" ? (
        <>
          <span className="grid size-5 place-items-center rounded-full bg-foreground/15 text-foreground">
            <Check className="size-3" strokeWidth={2.5} />
          </span>
          <span className="text-[12.5px] text-foreground/85">Yes</span>
        </>
      ) : value === "partial" ? (
        <>
          <span className="grid size-5 place-items-center rounded-full bg-foreground/[0.08] text-muted-foreground">
            <Minus className="size-3" strokeWidth={2.5} />
          </span>
          <span className="text-[12.5px] text-muted-foreground">Partial</span>
        </>
      ) : (
        <>
          <span className="grid size-5 place-items-center rounded-full bg-foreground/[0.04] text-muted-foreground/60">
            <X className="size-3" strokeWidth={2.5} />
          </span>
          <span className="text-[12.5px] text-muted-foreground">No</span>
        </>
      )}
    </div>
  );
}
