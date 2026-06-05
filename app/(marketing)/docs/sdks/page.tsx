import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "SDKs",
  description:
    "Idiomatic SDKs for the languages your team already writes — TypeScript, Python, Go, plus a CLI.",
};

const sdks = [
  {
    name: "TypeScript / Node",
    install: "pnpm add @gantry/sdk",
    repo: "github.com/gantry/sdk-typescript",
    note: "End-to-end types generated from the OpenAPI spec. Works in Node, Bun, Deno, Edge runtimes.",
  },
  {
    name: "Python",
    install: "pip install gantry",
    repo: "github.com/gantry/sdk-python",
    note: "Async by default. Pydantic v2 models for every resource. Compatible with Python 3.10+.",
  },
  {
    name: "Go",
    install: "go get gantry.com/sdk",
    repo: "github.com/gantry/sdk-go",
    note: "Idiomatic Go: explicit error returns, context-aware, generated from the same spec.",
  },
  {
    name: "CLI",
    install: "brew install gantry",
    repo: "github.com/gantry/cli",
    note: "Run any API call from your shell. Stream live events with `gantry events tail`.",
  },
];

export default function SdksPage() {
  return (
    <>
      <PageHero
        eyebrow="SDKs"
        title="Reads like the rest of your stack."
        description="Every SDK is generated from the same OpenAPI spec, hand-tuned, and ships with strict types, retries, idempotency keys and signed-webhook helpers built in."
        size="compact"
      />

      <Section spacing="default">
        <div className="grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {sdks.map((s) => (
            <article
              key={s.name}
              className="flex flex-col gap-4 p-8 sm:p-10 lg:p-12"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-[1.55rem] font-semibold leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[1.7rem]">
                  {s.name}
                </h3>
                <a
                  href={`https://${s.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={`${s.name} on GitHub`}
                >
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
              <div className="rounded-md border border-border bg-[oklch(0.155_0.005_264)] px-3 py-2 font-mono text-[12.5px] text-foreground">
                <span className="text-emerald-400/70">$ </span>
                {s.install}
              </div>
              <p className="max-w-md text-[14px] leading-relaxed text-muted-foreground">
                {s.note}
              </p>
              <p className="font-mono text-[11px] text-muted-foreground/70">
                {s.repo}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Built in, not bolted on
            </p>
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              The boring features your team wishes everyone shipped.
            </h2>
          </div>
          <ul className="flex flex-col gap-3 text-[15px] text-foreground/85">
            {[
              "Idempotency keys on every mutation, automatic on retries.",
              "Exponential backoff with jitter, capped at sensible defaults.",
              "Signed-webhook verification helpers (constant-time compare).",
              "Pagination cursors, not page numbers.",
              "Strict types for every resource, hand-tuned from OpenAPI.",
              "Drop-in fakes for local testing, no network required.",
            ].map((b) => (
              <li
                key={b}
                className="border-b border-border/60 pb-3 last:border-b-0"
              >
                {b}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="flex flex-col items-start gap-3 rounded-xl border border-border bg-surface-elevated/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[13.5px] font-medium text-foreground">
              Need an SDK we don&apos;t ship?
            </p>
            <p className="text-[13px] text-muted-foreground">
              Java, Ruby, .NET and PHP are on the roadmap. Open an issue on the
              relevant repo and we&apos;ll prioritise based on demand.
            </p>
          </div>
          <Link
            href="/docs/api"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            Use the REST API →
          </Link>
        </div>
      </Section>
    </>
  );
}
