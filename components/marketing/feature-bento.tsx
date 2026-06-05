import * as React from "react";

import { Section } from "./section";
import { SectionHeading } from "./section-heading";

export function FeatureBento() {
  return (
    <Section spacing="loose">
      <SectionHeading
        eyebrow="The platform"
        title="Everything you need to charge for software."
        description="Most teams stitch a payments stack out of four or five vendors. Gantry collapses it back into one — billing, checkout, tax, and operations under a single contract."
      />

      <div className="mt-16 grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {row1.map((cell) => (
          <Cell key={cell.title} cell={cell} />
        ))}
      </div>
      <div className="grid grid-cols-1 divide-y divide-border border-b border-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {row2.map((cell) => (
          <Cell key={cell.title} cell={cell} />
        ))}
      </div>
    </Section>
  );
}

type CellSpec = {
  readonly title: string;
  readonly description: string;
  readonly visual: React.ReactNode;
};

const row1: ReadonlyArray<CellSpec> = [
  {
    title: "Subscriptions",
    description:
      "Recurring plans with trials, proration, upgrades, downgrades and dunning — already wired up. Configure once, ship to any plan structure.",
    visual: <SubscriptionsArt />,
  },
  {
    title: "Usage Billing",
    description:
      "Meter tokens, API calls, GB-hours, anything. Stream events to Gantry and we turn them into invoices — to the cent, to the event.",
    visual: <UsageArt />,
  },
  {
    title: "Seats",
    description:
      "Pricing that scales with your customer's team. Add, remove, prorate automatically. Self-serve from the customer portal.",
    visual: <SeatsArt />,
  },
];

const row2: ReadonlyArray<CellSpec> = [
  {
    title: "Merchant of record",
    description:
      "Gantry is the legal seller in 60+ jurisdictions. Sales tax, VAT, GST, fraud and chargebacks live on our side of the line.",
    visual: <GlobeArt />,
  },
  {
    title: "Global checkout",
    description:
      "Hosted, embeddable, or fully drop-in. Localized in 22 languages. Apple Pay, Google Pay, SEPA, iDEAL, PIX, plus 14 cards.",
    visual: <CheckoutArt />,
  },
  {
    title: "Customer portal",
    description:
      "A branded self-serve portal you don't have to build. Invoices, plan changes, payment methods, downloads — all included.",
    visual: <PortalArt />,
  },
];

function Cell({ cell }: { cell: CellSpec }) {
  return (
    <article className="flex flex-col p-8 sm:p-10 lg:p-12">
      <h3 className="font-heading text-[1.7rem] font-semibold leading-[1.05] tracking-[-0.015em] text-foreground sm:text-[1.85rem]">
        {cell.title}
      </h3>
      <div className="mt-5 h-px w-10 bg-foreground/30" />
      <p className="mt-5 max-w-sm text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
        {cell.description}
      </p>
      <div className="mt-12 flex h-56 w-full items-center justify-center sm:mt-16 sm:h-64">
        <div className="text-foreground/85">{cell.visual}</div>
      </div>
    </article>
  );
}

const stroke: React.SVGProps<SVGSVGElement> = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function SubscriptionsArt() {

  return (
    <svg viewBox="0 0 220 220" width="200" height="200" {...stroke}>
      <path
        d="M110 35
               a75 75 0 1 1 -53 128
               a55 55 0 1 1 39 -94
               a35 35 0 1 1 -25 60"
      />
      <path d="M71 129 l-6 0 l3 -6" />
    </svg>
  );
}

function UsageArt() {

  return (
    <svg viewBox="0 0 220 220" width="200" height="200" {...stroke}>
      <circle cx="110" cy="110" r="80" />
      <circle cx="110" cy="110" r="58" opacity="0.85" />
      <circle cx="110" cy="110" r="36" opacity="0.7" />
      <circle cx="110" cy="110" r="14" opacity="0.55" />
    </svg>
  );
}

function SeatsArt() {

  const rows = [
    { width: 120, opacity: 1 },
    { width: 96, opacity: 0.85 },
    { width: 110, opacity: 0.7 },
    { width: 80, opacity: 0.55 },
  ];
  return (
    <svg viewBox="0 0 220 200" width="200" height="180" {...stroke}>
      {rows.map((r, i) => {
        const y = 40 + i * 32;
        return (
          <g key={i} opacity={r.opacity}>
            <rect x="30" y={y} width="18" height="18" rx="3" />
            <line x1="58" y1={y + 5} x2={58 + r.width * 0.55} y2={y + 5} />
            <line
              x1="58"
              y1={y + 13}
              x2={58 + r.width}
              y2={y + 13}
              opacity="0.55"
            />
          </g>
        );
      })}
    </svg>
  );
}

function GlobeArt() {

  return (
    <svg viewBox="0 0 200 200" width="180" height="190" {...stroke}>
      <path
        d="M 100 22
           L 162 46
           L 162 102
           C 162 142 132 168 100 178
           C 68 168 38 142 38 102
           L 38 46
           Z"
      />
      <line x1="50" y1="82" x2="150" y2="82" opacity="0.55" />
      <line x1="66" y1="110" x2="134" y2="110" opacity="0.4" />
      <line x1="82" y1="132" x2="118" y2="132" opacity="0.3" />
    </svg>
  );
}

function CheckoutArt() {

  return (
    <svg viewBox="0 0 260 200" width="240" height="180" {...stroke}>
      <rect x="40" y="40" width="180" height="120" rx="10" />
      <rect x="40" y="68" width="180" height="20" opacity="0.55" />
      <rect x="58" y="108" width="34" height="26" rx="3" opacity="0.75" />
      <line x1="58" y1="148" x2="118" y2="148" opacity="0.6" />
      <path d="M16 100 L34 100 M28 94 L34 100 L28 106" opacity="0.7" />
    </svg>
  );
}

function PortalArt() {

  return (
    <svg viewBox="0 0 240 200" width="220" height="180" {...stroke}>
      <rect x="68" y="34" width="120" height="150" rx="6" />
      <rect x="56" y="22" width="120" height="150" rx="6" opacity="0.7" />
      <rect x="44" y="10" width="120" height="150" rx="6" opacity="0.45" />
      <line x1="60" y1="46" x2="148" y2="46" />
      <line x1="60" y1="64" x2="124" y2="64" opacity="0.7" />
      <line x1="60" y1="82" x2="138" y2="82" opacity="0.7" />
      <line x1="60" y1="100" x2="116" y2="100" opacity="0.55" />
      <line x1="60" y1="118" x2="148" y2="118" opacity="0.55" />
    </svg>
  );
}
