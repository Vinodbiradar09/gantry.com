export type CompareCellValue = "yes" | "no" | "partial" | string;

export type CompareRow = {
  readonly capability: string;
  readonly gantry: CompareCellValue;
  readonly other: CompareCellValue;
  readonly note?: string;
};

export type Comparison = {
  readonly slug: string;
  readonly competitor: string;
  readonly competitorDomain: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly summary: ReadonlyArray<{
    readonly title: string;
    readonly description: string;
  }>;
  readonly rows: ReadonlyArray<CompareRow>;
};

export const comparisons: ReadonlyArray<Comparison> = [
  {
    slug: "polar",
    competitor: "Polar.sh",
    competitorDomain: "polar.sh",
    eyebrow: "Compare · Gantry vs Polar.sh",
    title: "The Polar.sh alternative for teams that bill on usage.",
    description:
      "Polar is a great merchant of record for indie devs selling subscriptions. Gantry is the same, plus programmable usage billing, seats, multi-currency, and the operational depth larger teams actually need in production.",
    summary: [
      {
        title: "Programmable metering",
        description:
          "Polar doesn't ship a metering pipeline. Gantry's meters handle millions of events per minute with idempotent ingest and per-event pricing.",
      },
      {
        title: "Per-seat pricing, with proration",
        description:
          "Gantry tracks seat counts to the second and writes prorated line items automatically — no Polar workaround required.",
      },
      {
        title: "Multi-currency presentment",
        description:
          "Charge in 22 currencies with localized checkout. Polar's checkout is single-currency at the time of writing.",
      },
    ],
    rows: [
      { capability: "Merchant of record", gantry: "yes", other: "yes" },
      { capability: "Programmable usage billing", gantry: "yes", other: "no" },
      { capability: "Seat-based pricing", gantry: "yes", other: "yes" },
      { capability: "Multi-currency presentment", gantry: "yes", other: "partial" },
      { capability: "Embeddable customer portal", gantry: "yes", other: "partial" },
      { capability: "Typed SDKs (TS / Py / Go)", gantry: "yes", other: "partial" },
      { capability: "Free for OSS / students", gantry: "yes", other: "no" },
      { capability: "Per-charge fee", gantry: "1.9–4%", other: "4%+" },
    ],
  },
  {
    slug: "stripe",
    competitor: "Stripe",
    competitorDomain: "stripe.com",
    eyebrow: "Compare · Gantry vs Stripe",
    title: "The Stripe alternative when you want tax handled for you.",
    description:
      "Stripe is the gold standard processor — but you're the merchant of record, you file the taxes, and you eat the fraud liability. Gantry does the same job and absorbs all of that, so your team can stay shipping.",
    summary: [
      {
        title: "Tax filed and remitted",
        description:
          "Gantry registers, collects, files, and remits tax in 60+ jurisdictions. With Stripe Tax, you still own the legal filing.",
      },
      {
        title: "Chargeback liability on us",
        description:
          "When Gantry is merchant of record, chargeback losses come out of our pocket — not yours. Stripe leaves this to you.",
      },
      {
        title: "One contract, one payout",
        description:
          "Gantry is one platform fee, one global payout, one tax return. Stripe Tax + Stripe Atlas + Stripe Connect is three.",
      },
    ],
    rows: [
      { capability: "Merchant of record", gantry: "yes", other: "no" },
      { capability: "Sales tax / VAT / GST filing", gantry: "yes", other: "partial" },
      { capability: "Programmable usage billing", gantry: "yes", other: "yes" },
      { capability: "Embeddable customer portal", gantry: "yes", other: "yes" },
      { capability: "Multi-currency presentment", gantry: "yes", other: "yes" },
      { capability: "Chargeback liability covered", gantry: "yes", other: "no" },
      { capability: "Typed SDKs (TS / Py / Go)", gantry: "yes", other: "yes" },
      { capability: "Per-charge fee", gantry: "1.9–4%", other: "2.9% + tax" },
    ],
  },
  {
    slug: "lemonsqueezy",
    competitor: "Lemon Squeezy",
    competitorDomain: "lemonsqueezy.com",
    eyebrow: "Compare · Gantry vs Lemon Squeezy",
    title: "The Lemon Squeezy alternative built for software teams.",
    description:
      "Lemon Squeezy is a clean MoR for digital downloads and simple subscriptions. Gantry is the same posture, paired with the engineering depth — usage billing, seats, idempotent webhooks, typed SDKs — that software teams need to scale.",
    summary: [
      {
        title: "Programmable, not just plans",
        description:
          "Lemon Squeezy doesn't expose programmable meters. Gantry's metering API handles tokens, GPU minutes, calls — anything.",
      },
      {
        title: "Engineering-grade SDKs",
        description:
          "Strict types, signed webhooks, idempotency keys, retries — all first-party. Lemon Squeezy's SDKs are community-maintained.",
      },
      {
        title: "Lower per-charge fees",
        description:
          "Gantry starts at 4% on Starter and tiers down to 1.9% on Scale. Lemon Squeezy is 5% + $0.50 with no volume tier.",
      },
    ],
    rows: [
      { capability: "Merchant of record", gantry: "yes", other: "yes" },
      { capability: "Programmable usage billing", gantry: "yes", other: "no" },
      { capability: "Seat-based pricing", gantry: "yes", other: "no" },
      { capability: "Embeddable customer portal", gantry: "yes", other: "partial" },
      { capability: "Multi-currency presentment", gantry: "yes", other: "no" },
      { capability: "Idempotent, signed webhooks", gantry: "yes", other: "yes" },
      { capability: "Typed SDKs (TS / Py / Go)", gantry: "yes", other: "no" },
      { capability: "Per-charge fee", gantry: "1.9–4%", other: "5%+" },
    ],
  },
];

export function getComparisonBySlug(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}
