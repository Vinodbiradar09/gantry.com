import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "API Reference",
  description:
    "Every Gantry endpoint, every field, every example — versioned and searchable.",
};

const groups = [
  {
    name: "Core",
    endpoints: [
      { method: "POST", path: "/v1/customers", title: "Create a customer" },
      { method: "POST", path: "/v1/products", title: "Create a product" },
      { method: "POST", path: "/v1/prices", title: "Create a price" },
      { method: "POST", path: "/v1/subscriptions", title: "Subscribe a customer" },
    ],
  },
  {
    name: "Checkout",
    endpoints: [
      { method: "POST", path: "/v1/checkout.sessions", title: "Create a checkout session" },
      { method: "GET", path: "/v1/checkout.sessions/:id", title: "Retrieve a session" },
      { method: "POST", path: "/v1/checkout.sessions/:id/expire", title: "Expire a session" },
    ],
  },
  {
    name: "Usage billing",
    endpoints: [
      { method: "POST", path: "/v1/meters", title: "Define a meter" },
      { method: "POST", path: "/v1/events", title: "Ingest events" },
      { method: "GET", path: "/v1/usage", title: "Query aggregated usage" },
    ],
  },
  {
    name: "Operations",
    endpoints: [
      { method: "GET", path: "/v1/payouts", title: "List payouts" },
      { method: "GET", path: "/v1/disputes", title: "List disputes" },
      { method: "POST", path: "/v1/refunds", title: "Issue a refund" },
      { method: "POST", path: "/v1/webhooks", title: "Register a webhook endpoint" },
    ],
  },
];

export default function ApiPage() {
  return (
    <>
      <PageHero
        eyebrow="API Reference"
        title="Every endpoint, every field."
        description="Gantry's API is REST over JSON, versioned via the URL prefix. Authentication is a bearer token in the Authorization header. Idempotency keys are honoured on every mutation."
        size="compact"
      >
        <div className="mt-4 flex flex-wrap gap-2 text-[12.5px]">
          <span className="rounded-md border border-border bg-surface-elevated px-3 py-1 font-mono text-foreground">
            Base · https://api.gantry.com
          </span>
          <span className="rounded-md border border-border bg-surface-elevated px-3 py-1 font-mono text-muted-foreground">
            Version · 2025-06
          </span>
        </div>
      </PageHero>

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[280px_1fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Quickstart
            </p>
            <h2 className="font-heading text-2xl font-semibold leading-[1.1] tracking-[-0.015em] text-foreground">
              Authenticate.
            </h2>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              Every request carries an{" "}
              <span className="font-mono text-foreground">
                Authorization: Bearer
              </span>{" "}
              header signed with your secret key. Test mode and live mode use
              different keys; rotate either at any time from the dashboard.
            </p>
            <p className="text-[13px] text-muted-foreground/85">
              <Link
                href="/docs/sdks"
                className="text-foreground underline-offset-4 hover:underline"
              >
                Use an SDK instead →
              </Link>
            </p>
          </div>

          <div className="rounded-xl border border-border bg-[oklch(0.155_0.005_264)] p-5 font-mono text-[12.5px] leading-[1.85]">
            <p className="text-muted-foreground">
              <span className="text-emerald-400/70">$</span> curl
              https://api.gantry.com/v1/customers \
            </p>
            <p className="text-muted-foreground">
              {"  "}-H{" "}
              <span className="text-foreground">
                &apos;Authorization: Bearer sk_live_…&apos;
              </span>{" "}
              \
            </p>
            <p className="text-muted-foreground">
              {"  "}-H{" "}
              <span className="text-foreground">
                &apos;Idempotency-Key: 8f1b…&apos;
              </span>
            </p>
          </div>
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          Endpoints
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          The shape of the API.
        </h2>

        <div className="mt-12 flex flex-col gap-12">
          {groups.map((g) => (
            <div key={g.name} className="flex flex-col gap-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {g.name}
              </h3>
              <ul className="divide-y divide-border border-y border-border">
                {g.endpoints.map((e) => (
                  <li
                    key={e.path}
                    className="grid grid-cols-[64px_1fr_auto] items-center gap-4 px-4 py-3 sm:px-6"
                  >
                    <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-emerald-400/85">
                      {e.method}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-mono text-[13px] text-foreground">
                        {e.path}
                      </span>
                      <span className="text-[12.5px] text-muted-foreground">
                        {e.title}
                      </span>
                    </div>
                    <ArrowUpRight className="size-4 text-muted-foreground" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
