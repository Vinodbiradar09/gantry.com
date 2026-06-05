export type ProductFeature = {
  readonly title: string;
  readonly description: string;
};

export type Product = {
  readonly slug: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly features: ReadonlyArray<ProductFeature>;
  readonly bullets: ReadonlyArray<string>;
};

export const products: ReadonlyArray<Product> = [
  {
    slug: "subscriptions",
    eyebrow: "Product · Subscriptions",
    title: "Subscriptions, on autopilot.",
    tagline: "Recurring revenue without the wiring",
    description:
      "Trials, upgrades, downgrades, proration and dunning — already built. Configure once, ship to any plan structure, then move on.",
    features: [
      {
        title: "Plan changes that just work",
        description:
          "Upgrade, downgrade, switch interval, swap currencies — Gantry handles the proration math and writes one clean invoice.",
      },
      {
        title: "Smart dunning",
        description:
          "Automatic retries on failed renewals with exponential backoff, paired with email and webhook notifications you control.",
      },
      {
        title: "Trials, coupons, gifts",
        description:
          "Run free trials, paid trials, percent-off coupons, fixed-amount discounts, and gift subscriptions — at any plan tier.",
      },
      {
        title: "Cancellation flows",
        description:
          "Pause, downgrade, or cancel — with optional save offers, exit surveys, and grace periods, all configurable per product.",
      },
    ],
    bullets: [
      "Per-seat, per-unit, per-tier — any pricing model.",
      "Multi-currency presentment in 22 languages.",
      "Synced webhooks at every state transition.",
      "Customer portal so users self-serve every change.",
    ],
  },
  {
    slug: "usage-billing",
    eyebrow: "Product · Usage Billing",
    title: "Bill any event, in any currency.",
    tagline: "Metering for modern software",
    description:
      "Stream events to Gantry. We aggregate, price and invoice them — so you can charge for tokens, GPU minutes, API calls, or anything else.",
    features: [
      {
        title: "Define a meter once",
        description:
          "Sum, count, max, last-value or unique aggregations. Filter and group by any event property, retroactive or live.",
      },
      {
        title: "Tiered & graduated pricing",
        description:
          "Volume tiers, graduated tiers, package pricing, prepaid commits, and overage rates — all in one rate card.",
      },
      {
        title: "Sub-second ingest",
        description:
          "Our hot tier handles millions of events per minute and exposes them in customer dashboards within seconds.",
      },
      {
        title: "Replay & reconciliation",
        description:
          "Idempotent ingest with exactly-once semantics, plus tooling to backfill, replay, or rebuild any billing period.",
      },
    ],
    bullets: [
      "$0.03 per metered event at scale.",
      "Idempotency keys, signed events, replay-safe.",
      "TypeScript, Python, Go SDKs and a CLI.",
      "Customer-facing usage dashboards included.",
    ],
  },
  {
    slug: "seats",
    eyebrow: "Product · Seats",
    title: "Pricing that scales with the team.",
    tagline: "Per-seat billing without the spreadsheets",
    description:
      "Add and remove seats automatically. Prorate. Enforce limits. Let your customers self-serve from the portal — and watch revenue track headcount.",
    features: [
      {
        title: "Auto-prorated additions",
        description:
          "Seat changes during the period generate prorated line items on the next invoice — no manual math, no support tickets.",
      },
      {
        title: "Caps, minimums, included seats",
        description:
          "Enforce a minimum, set a hard cap, or include N seats per plan tier — Gantry tracks every dimension.",
      },
      {
        title: "SCIM & directory sync",
        description:
          "Hook seat counts to your customer's identity provider with our SCIM endpoint, or use webhooks to sync on demand.",
      },
      {
        title: "Self-serve portal",
        description:
          "Admins add and remove members from your branded customer portal — every change writes to Gantry instantly.",
      },
    ],
    bullets: [
      "Prorate to the second, second-precision invoicing.",
      "Per-domain bulk seats for self-serve teams.",
      "Audit log of every membership change.",
      "Move seats between teams, keep their history.",
    ],
  },
  {
    slug: "checkout",
    eyebrow: "Product · Checkout",
    title: "Checkout, localized in 22 languages.",
    tagline: "A converting checkout, dropped in",
    description:
      "Hosted, embeddable, or fully drop-in. Apple Pay, Google Pay, SEPA, iDEAL, PIX, plus 14 cards — all out of the box, all P95 under 80ms.",
    features: [
      {
        title: "Three integration modes",
        description:
          "Use a single hosted page, embed our widget, or render the headless API. Gantry adapts to whatever architecture you ship.",
      },
      {
        title: "Smart payment methods",
        description:
          "We auto-detect the customer's region and surface the methods most likely to convert — wallets first, cards second, local methods inline.",
      },
      {
        title: "Optimised conversion",
        description:
          "Real-time card validation, address autocomplete, network token retries, and field-level fraud signals raise completion to 98%+.",
      },
      {
        title: "Subscription & one-time",
        description:
          "Switch between recurring and one-time products on the same page — without rebuilding the checkout each time.",
      },
    ],
    bullets: [
      "P95 checkout latency under 80ms globally.",
      "Custom domains, custom branding, custom CSS.",
      "Real-time analytics and abandoned-cart recovery.",
      "Compliant 3DS2 flows with smart authentication.",
    ],
  },
  {
    slug: "tax",
    eyebrow: "Product · Tax & MoR",
    title: "Tax & compliance, on us.",
    tagline: "Merchant of record in 60+ jurisdictions",
    description:
      "Gantry is the legal seller of your product. We collect, file, and remit sales tax, VAT and GST — and absorb fraud and chargebacks on your behalf.",
    features: [
      {
        title: "Always the right tax",
        description:
          "Real-time rate lookups for every jurisdiction we operate in, plus product-type and customer-type rules baked in.",
      },
      {
        title: "Filing & remittance",
        description:
          "We file the returns and remit the funds. You see one clean payout, with a per-jurisdiction breakdown in the dashboard.",
      },
      {
        title: "Fraud & disputes",
        description:
          "We absorb chargeback liability where Gantry is MoR. Disputes are auto-evidenced from your event stream where possible.",
      },
      {
        title: "Compliance reports",
        description:
          "SOC 2 Type II, PCI DSS Level 1, GDPR-ready. Reports and DPAs available for download under NDA.",
      },
    ],
    bullets: [
      "Tax registered or registrable in 60+ jurisdictions.",
      "Live tax rate API, per-line-item or per-invoice.",
      "EU OSS, UK VAT, US sales tax, India GST.",
      "Single payout, single 1099, single audit trail.",
    ],
  },
  {
    slug: "portal",
    eyebrow: "Product · Customer portal",
    title: "A portal you don't have to build.",
    tagline: "Self-serve account management",
    description:
      "Invoices, plan changes, payment methods, downloads — all branded, embeddable, and white-labelled to your domain.",
    features: [
      {
        title: "Branded out of the box",
        description:
          "Custom domain, logo, palette, typography. The portal looks and feels like an extension of your product, not Gantry.",
      },
      {
        title: "Plan management",
        description:
          "Customers upgrade, downgrade, swap intervals, add seats and pause subscriptions — without ever opening a support ticket.",
      },
      {
        title: "Invoices & receipts",
        description:
          "Searchable history, downloadable PDFs, line-item breakdowns, and one-click resend to billing inboxes.",
      },
      {
        title: "Embed it anywhere",
        description:
          "Mount the portal at your own subdomain, embed it in an iframe, or use the headless API to build it natively into your app.",
      },
    ],
    bullets: [
      "Single sign-on or magic-link login.",
      "Localized in the same 22 languages as checkout.",
      "Roles for admins, billing-only, and view-only.",
      "Audit trail of every customer-side change.",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
