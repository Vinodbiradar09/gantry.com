import * as React from "react";

import { cn } from "@/lib/utils";
import { Section } from "./section";
import { SectionHeading } from "./section-heading";

type Integration = {
  readonly name: string;
  readonly category: string;
  readonly glyph: React.ReactNode;
};

const integrations: ReadonlyArray<Integration> = [
  { name: "Stripe", category: "Card processor", glyph: <StripeGlyph /> },
  { name: "Vercel", category: "Deploy", glyph: <VercelGlyph /> },
  { name: "Cloudflare", category: "Edge", glyph: <CloudflareGlyph /> },
  { name: "Supabase", category: "Auth", glyph: <SupabaseGlyph /> },
  { name: "Clerk", category: "Auth", glyph: <ClerkGlyph /> },
  { name: "Linear", category: "Ops", glyph: <LinearGlyph /> },
  { name: "Slack", category: "Ops", glyph: <SlackGlyph /> },
  { name: "Notion", category: "Ops", glyph: <NotionGlyph /> },
  { name: "Segment", category: "Analytics", glyph: <SegmentGlyph /> },
  { name: "PostHog", category: "Analytics", glyph: <PostHogGlyph /> },
];

export function Integrations() {
  return (
    <Section spacing="default" className="border-t border-border/60">
      <SectionHeading
        eyebrow="Plays well with your stack"
        title="Wires up to the tools you already run."
        description="Gantry ships first-party integrations with the developer tools, auth providers, and analytics platforms most modern teams already depend on."
      />

      <div className="mt-12 grid grid-cols-2 divide-x divide-y divide-border border-y border-border sm:grid-cols-3 md:grid-cols-5">
        {integrations.map((it) => (
          <div
            key={it.name}
            className={cn(
              "group flex flex-col items-center justify-center gap-4 px-4 py-10 sm:py-12",
              "transition-colors hover:bg-surface-elevated/40",
            )}
          >
            <span className="grid size-9 place-items-center text-foreground/80 transition-colors group-hover:text-foreground [&_svg]:size-7">
              {it.glyph}
            </span>
            <div className="flex flex-col items-center gap-1">
              <span className="text-[14px] font-medium text-foreground">
                {it.name}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground/70">
                {it.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-[12.5px] text-muted-foreground sm:text-left">
        Plus first-party connectors for HubSpot, Datadog, Salesforce, Twilio,
        and 40 more.{" "}
        <a
          href="/docs/integrations"
          className="text-foreground underline-offset-4 hover:underline"
        >
          See the full directory →
        </a>
      </p>
    </Section>
  );
}

function StripeGlyph() {

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M17 7 C 14 4.5 9 5 8 8 C 7 11 11 11.5 14 12.5 C 17 13.5 17 17 14 18.5 C 11 20 7 19 6 17" />
    </svg>
  );
}

function VercelGlyph() {

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 3 L22.4 21 L1.6 21 Z" />
    </svg>
  );
}

function CloudflareGlyph() {

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M7.5 18 H17.5 a3.5 3.5 0 0 0 0.6 -6.95 a5 5 0 0 0 -9.6 -1 a3.5 3.5 0 0 0 -1 7.95 H7.5 Z" />
    </svg>
  );
}

function SupabaseGlyph() {

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13.2 2 L4 13.4 a0.8 0.8 0 0 0 0.6 1.3 H10 L9 22 a0.5 0.5 0 0 0 0.9 0.4 L20 10.6 a0.8 0.8 0 0 0 -0.6 -1.3 H14 L15 2.4 A0.5 0.5 0 0 0 14.2 2 Z" />
    </svg>
  );
}

function ClerkGlyph() {

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M19 6 a8 8 0 1 0 0 12" />
      <path d="M16 9 a4.5 4.5 0 1 0 0 6" opacity="0.55" />
    </svg>
  );
}

function LinearGlyph() {

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M 6 9 a 7 7 0 0 1 12 -1.5" opacity="0.55" />
    </svg>
  );
}

function SlackGlyph() {

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <rect x="9.5" y="2" width="5" height="9" rx="2.5" />
      <rect x="9.5" y="13" width="5" height="9" rx="2.5" opacity="0.85" />
      <rect x="2" y="9.5" width="9" height="5" rx="2.5" opacity="0.85" />
      <rect x="13" y="9.5" width="9" height="5" rx="2.5" />
    </svg>
  );
}

function NotionGlyph() {

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M5 19 V 5 L19 19 V 5" />
    </svg>
  );
}

function SegmentGlyph() {

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M12 4 a8 8 0 0 1 7 4.2" />
      <path d="M12 20 a8 8 0 0 1 -7 -4.2" opacity="0.7" />
      <line x1="14" y1="9" x2="20.5" y2="9" />
      <line x1="3.5" y1="15" x2="10" y2="15" opacity="0.7" />
    </svg>
  );
}

function PostHogGlyph() {

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <rect x="3.5" y="3.5" width="6" height="6" rx="1.6" />
      <rect x="11" y="3.5" width="6" height="6" rx="1.6" opacity="0.85" />
      <rect x="3.5" y="11" width="6" height="6" rx="1.6" opacity="0.85" />
      <rect x="11" y="11" width="6" height="6" rx="1.6" opacity="0.7" />
      <path d="M18.5 3.5 L21 6 L18.5 8.5 Z" opacity="0.55" />
    </svg>
  );
}
