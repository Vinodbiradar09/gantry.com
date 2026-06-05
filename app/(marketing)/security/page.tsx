import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How Gantry secures your business data, your customers' PII, and the funds we process.",
};

const certifications = [
  { name: "SOC 2 Type II", body: "Audited annually by a Big Four firm. Reports under NDA." },
  { name: "PCI DSS Level 1", body: "Certified service provider. Quarterly external scans." },
  { name: "GDPR & CCPA", body: "Data Processing Addendum and Standard Contractual Clauses on file." },
  { name: "ISO 27001", body: "Information security management system, audited annually." },
];

const practices = [
  {
    title: "Encryption everywhere",
    body: "TLS 1.3 in transit. AES-256 at rest. Customer-managed keys available on Scale.",
  },
  {
    title: "Hardware-backed secrets",
    body: "API keys and signing material live in HSM-backed key stores; never in app memory.",
  },
  {
    title: "Least-privilege access",
    body: "Role-based access to production with break-glass alerts. Two reviewers on every infra change.",
  },
  {
    title: "Penetration testing",
    body: "Quarterly external pentests, monthly internal red-team exercises, public bug bounty.",
  },
  {
    title: "Incident response",
    body: "24/7 on-call. Customer-facing post-mortems within five business days of any P0.",
  },
  {
    title: "Data residency",
    body: "Region-pinned deployments in US, EU, and APAC. Customer data never crosses regions.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Built for the boring auditor."
        description="Gantry handles money and personal data, so we treat security as a product surface. SOC 2 Type II, PCI DSS Level 1, ISO 27001, GDPR — all current, all audited, all available under NDA."
      >
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="mailto:security@gantry.com"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            Request audit reports →
          </a>
          <a
            href="/.well-known/security.txt"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            security.txt
          </a>
        </div>
      </PageHero>

      <Section spacing="default">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          Certifications
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          Audited, certified, and current.
        </h2>
        <div className="mt-12 grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {certifications.map((c) => (
            <article
              key={c.name}
              className="flex flex-col gap-3 p-8 sm:p-10 lg:p-12"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-foreground" />
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
                  {c.name}
                </p>
              </div>
              <h3 className="font-heading text-[1.55rem] font-semibold leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[1.7rem]">
                Up to date
              </h3>
              <div className="h-px w-10 bg-foreground/30" />
              <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
                {c.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          How we operate
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          Practices.
        </h2>
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {practices.map((p) => (
            <li
              key={p.title}
              className="grid grid-cols-1 gap-3 px-4 py-5 sm:grid-cols-[260px_1fr] sm:gap-8 sm:px-6"
            >
              <span className="font-heading text-[15px] font-semibold tracking-[-0.005em] text-foreground">
                {p.title}
              </span>
              <p className="text-[14px] leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="flex flex-col items-start gap-3 rounded-xl border border-border bg-surface-elevated/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[13.5px] font-medium text-foreground">
              Found a vulnerability?
            </p>
            <p className="text-[13px] text-muted-foreground">
              We acknowledge security reports within one business day and pay
              bounties under our published policy.
            </p>
          </div>
          <Link
            href="/legal/responsible-disclosure"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            Disclosure policy →
          </Link>
        </div>
      </Section>
    </>
  );
}
