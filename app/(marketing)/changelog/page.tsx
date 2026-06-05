import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Changelog",
  description: "What we shipped and when. Updated weekly.",
};

type Release = {
  readonly version: string;
  readonly date: string;
  readonly tag: "Major" | "Minor" | "Patch";
  readonly title: string;
  readonly notes: ReadonlyArray<string>;
};

const releases: ReadonlyArray<Release> = [
  {
    version: "2.4.0",
    date: "2025-06-04",
    tag: "Minor",
    title: "Per-jurisdiction tax breakdown in payouts",
    notes: [
      "Payout statements now include a per-jurisdiction tax remittance line.",
      "New /v1/payouts.tax endpoint exposes the same breakdown via API.",
      "Multi-currency payouts now group by settlement currency, not source.",
    ],
  },
  {
    version: "2.3.0",
    date: "2025-05-22",
    tag: "Minor",
    title: "Embeddable customer portal",
    notes: [
      "Drop the portal into your app via <iframe> or our React component.",
      "All portal events surface as webhooks (portal.session.created, etc.).",
      "Theme tokens accept Tailwind variables for end-to-end brand parity.",
    ],
  },
  {
    version: "2.2.0",
    date: "2025-05-12",
    tag: "Major",
    title: "Usage billing 2.0",
    notes: [
      "Rebuilt metering pipeline on a column store with hot-tier ingest.",
      "Idempotent ingest with exactly-once semantics across replays.",
      "Tiered, graduated, package, and prepaid commit pricing in one rate card.",
    ],
  },
  {
    version: "2.1.4",
    date: "2025-05-01",
    tag: "Patch",
    title: "Apple Pay 3DS fallbacks",
    notes: [
      "Smarter fallback when Apple Pay 3DS challenge times out.",
      "Reduced average checkout latency to 78ms p95 (was 92ms).",
    ],
  },
  {
    version: "2.1.0",
    date: "2025-04-18",
    tag: "Minor",
    title: "SCIM directory sync for seats",
    notes: [
      "Hook seat counts directly to your customer's identity provider.",
      "Optional bulk-sync endpoint for one-time imports.",
    ],
  },
  {
    version: "2.0.0",
    date: "2025-03-30",
    tag: "Major",
    title: "Gantry 2.0",
    notes: [
      "Versioned APIs, dashboard rewrite, refreshed SDKs across TS/Py/Go.",
      "MoR coverage expanded to 60+ jurisdictions.",
      "Customer portal moved to first-party (was a partner integration).",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <>
      <PageHero
        eyebrow="Changelog"
        title="What we shipped, and when."
        description="Gantry releases on a weekly cadence. Major versions are reserved for breaking API changes — we haven't shipped one in over a year. Subscribe to /changelog.atom for an RSS feed."
      />

      <Section spacing="default">
        <ol className="flex flex-col gap-12">
          {releases.map((r) => (
            <li
              key={r.version}
              className="grid grid-cols-1 gap-6 border-t border-border/60 pt-10 first:border-t-0 first:pt-0 lg:grid-cols-[200px_1fr] lg:gap-12"
            >
              <div className="flex flex-col gap-2">
                <p className="font-mono text-[11.5px] text-muted-foreground">
                  {formatDate(r.date)}
                </p>
                <p className="font-mono text-[13px] font-medium text-foreground">
                  v{r.version}
                </p>
                <Badge
                  variant={
                    r.tag === "Major"
                      ? "brand"
                      : r.tag === "Minor"
                        ? "outline"
                        : "muted"
                  }
                  size="sm"
                  className="self-start"
                >
                  {r.tag}
                </Badge>
              </div>

              <div className="flex flex-col gap-4">
                <h2 className="font-heading text-2xl font-semibold leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[1.7rem]">
                  {r.title}
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {r.notes.map((n) => (
                    <li
                      key={n}
                      className="flex gap-3 text-[14.5px] leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/50" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
