import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Cog,
  CreditCard,
  KeyRound,
  Layers,
  PlayCircle,
  Plug2,
  Repeat2,
  Search,
  Sparkles,
  Webhook,
  Zap,
} from "lucide-react";

import { Container } from "@/components/marketing/container";
import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Guides, recipes, and the full Gantry API reference — everything you need to ship production payments today.",
};

const quickStarts = [
  {
    icon: PlayCircle,
    title: "Get started in 5 minutes",
    description:
      "Install the SDK, ship a checkout, take your first live charge.",
    href: "/docs/quickstart",
    badge: "Start here",
  },
  {
    icon: Repeat2,
    title: "Subscriptions cookbook",
    description:
      "Trials, upgrades, downgrades, proration, dunning — by example.",
    href: "/docs/subscriptions",
  },
  {
    icon: Zap,
    title: "Usage billing in 10 minutes",
    description:
      "Define a meter, ingest events, render an invoice line by line.",
    href: "/docs/usage",
  },
  {
    icon: Webhook,
    title: "Webhooks you can trust",
    description:
      "Idempotent receivers, signature verification, replay protection.",
    href: "/docs/webhooks",
  },
];

const sections = [
  {
    heading: "Concepts",
    items: [
      {
        icon: BookOpen,
        title: "Architecture overview",
        href: "/docs/concepts/architecture",
      },
      { icon: Layers, title: "Data model", href: "/docs/concepts/data-model" },
      { icon: KeyRound, title: "Authentication", href: "/docs/concepts/auth" },
      { icon: Cog, title: "Idempotency", href: "/docs/concepts/idempotency" },
    ],
  },
  {
    heading: "Build",
    items: [
      {
        icon: CreditCard,
        title: "Hosted checkout",
        href: "/docs/checkout/hosted",
      },
      { icon: Plug2, title: "Embeddable widget", href: "/docs/checkout/embed" },
      { icon: Code2, title: "Headless API", href: "/docs/checkout/headless" },
      { icon: Sparkles, title: "Customer portal", href: "/docs/portal" },
    ],
  },
  {
    heading: "Operate",
    items: [
      { icon: BookOpen, title: "Tax & MoR", href: "/docs/tax" },
      { icon: BookOpen, title: "Disputes & refunds", href: "/docs/disputes" },
      { icon: BookOpen, title: "Payouts", href: "/docs/payouts" },
      { icon: BookOpen, title: "Audit log", href: "/docs/audit" },
    ],
  },
  {
    heading: "SDKs",
    items: [
      {
        icon: Code2,
        title: "TypeScript / Node",
        href: "/docs/sdks/typescript",
      },
      { icon: Code2, title: "Python", href: "/docs/sdks/python" },
      { icon: Code2, title: "Go", href: "/docs/sdks/go" },
      { icon: Code2, title: "CLI", href: "/docs/sdks/cli" },
    ],
  },
];

export default function DocsHomePage() {
  return (
    <>
      <section className="relative border-b border-border/60">
        <Container>
          <div className="flex flex-col items-center gap-6 py-20 text-center sm:py-28">
            <Badge variant="outline">Documentation</Badge>
            <h1 className="font-heading max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-foreground sm:text-6xl">
              Build with Gantry.
            </h1>
            <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Guides, references, and recipes for shipping payments fast.
              Everything is versioned, every example is runnable.
            </p>

            <div className="mt-2 flex w-full max-w-xl items-center gap-2 rounded-lg border border-border bg-surface-elevated/70 px-3 py-2 text-sm text-muted-foreground">
              <Search className="size-4" />
              <span className="flex-1 truncate">Search the docs…</span>
              <kbd className="rounded bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground/80">
                ⌘K
              </kbd>
            </div>
          </div>
        </Container>
      </section>

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickStarts.map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className={cn(
                "group flex flex-col gap-3 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-foreground/20",
              )}
            >
              <div className="flex items-center justify-between">
                <span className="grid size-9 place-items-center rounded-md border border-border bg-surface-elevated text-foreground/85">
                  <q.icon className="size-4" />
                </span>
                {q.badge ? <Badge variant="outline">{q.badge}</Badge> : null}
              </div>
              <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
                {q.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                {q.description}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 text-[12.5px] text-foreground/85">
                Read guide{" "}
                <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {sections.map((s) => (
            <div key={s.heading} className="flex flex-col gap-3">
              <SectionHeading title={s.heading} className="[&_h2]:text-xl" />
              <ul className="mt-2 flex flex-col gap-1">
                {s.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-2 rounded-md px-2 py-2 text-sm text-foreground/85 transition-colors hover:bg-muted/40 hover:text-foreground"
                    >
                      <item.icon className="size-3.5 text-muted-foreground" />
                      <span className="flex-1">{item.title}</span>
                      <ArrowUpRight className="size-3 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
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
