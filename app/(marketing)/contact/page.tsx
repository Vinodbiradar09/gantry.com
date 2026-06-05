import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Gantry team — sales, support, security, press.",
};

const channels = [
  {
    label: "Sales",
    description: "Pricing, scoping, MSAs, and architecture reviews.",
    href: "mailto:sales@gantry.com",
    handle: "sales@gantry.com",
  },
  {
    label: "Support",
    description: "Account, billing, integration help — engineers on call 24/7.",
    href: "mailto:support@gantry.com",
    handle: "support@gantry.com",
  },
  {
    label: "Security",
    description: "Vulnerability disclosure, audit reports, DPA, subprocessors.",
    href: "mailto:security@gantry.com",
    handle: "security@gantry.com",
  },
  {
    label: "Press",
    description: "Media inquiries, brand assets, founder availability.",
    href: "mailto:press@gantry.com",
    handle: "press@gantry.com",
  },
] as const;

const offices = [
  {
    city: "San Francisco",
    address: "548 Market St, San Francisco, CA 94104, USA",
    role: "Headquarters",
  },
  {
    city: "Berlin",
    address: "Friedrichstraße 12, 10117 Berlin, Germany",
    role: "EU operations",
  },
  {
    city: "Singapore",
    address: "1 Raffles Place, #20-01, Singapore 048616",
    role: "APAC operations",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a real engineer."
        description="Pick a channel — every inbox below is monitored by humans on our team. We aim to reply within four business hours, every weekday."
      />

      <Section spacing="default">
        <div className="grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="group flex flex-col gap-3 p-8 transition-colors hover:bg-surface-elevated/30 sm:p-10 lg:p-12"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
                  {c.label}
                </p>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h3 className="font-heading text-[1.55rem] font-semibold leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[1.7rem]">
                {c.handle}
              </h3>
              <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
                {c.description}
              </p>
            </a>
          ))}
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Offices
            </p>
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              Three offices, one platform.
            </h2>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              Most of the team works asynchronously. We meet in person at one
              of the offices below for onboarding, planning, and the
              occasional shipping party.
            </p>
            <p className="text-[13px] text-muted-foreground/85">
              <Link
                href="/careers"
                className="text-foreground underline-offset-4 hover:underline"
              >
                We&apos;re hiring →
              </Link>
            </p>
          </div>

          <ul className="flex flex-col gap-3">
            {offices.map((o) => (
              <li
                key={o.city}
                className="flex flex-col gap-1.5 border-b border-border/60 pb-4 last:border-b-0"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-heading text-lg font-semibold tracking-[-0.01em] text-foreground">
                    {o.city}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground/70">
                    {o.role}
                  </span>
                </div>
                <p className="text-[14px] text-muted-foreground">{o.address}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="flex flex-col items-start gap-3 rounded-xl border border-border bg-surface-elevated/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Mail className="size-5 text-foreground" />
            <div>
              <p className="text-[13.5px] font-medium text-foreground">
                Just want to say hi?
              </p>
              <p className="text-[13px] text-muted-foreground">
                hi@gantry.com — every founder reads this inbox.
              </p>
            </div>
          </div>
          <a
            href="mailto:hi@gantry.com"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            Email us →
          </a>
        </div>
      </Section>
    </>
  );
}
