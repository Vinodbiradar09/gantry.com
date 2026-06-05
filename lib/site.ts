

export type NavLink = {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
  readonly external?: boolean;
};

export type NavGroup = {
  readonly label: string;
  readonly href?: string;
  readonly description?: string;
  readonly columns?: ReadonlyArray<{
    readonly heading: string;
    readonly items: ReadonlyArray<NavLink>;
  }>;
};

export const siteConfig = {
  name: "Gantry",
  tagline: "The payments layer for builders",
  description:
    "Gantry is the merchant of record built for modern software. Ship subscriptions, usage billing, seats, and global checkout in an afternoon — without the tax, fraud, and dunning busywork.",
  url: "https://gantry.com",
  handles: {
    twitter: "@gantry",
    github: "gantry",
  },
  links: {
    twitter: "https://twitter.com/gantry",
    github: "https://github.com/gantry/gantry",
    discord: "https://discord.gg/gantry",
    linkedin: "https://linkedin.com/company/gantry",
    youtube: "https://youtube.com/@gantry",
    status: "https://status.gantry.com",
    changelog: "/changelog",
    contact: "mailto:hi@gantry.com",
    support: "mailto:support@gantry.com",
    security: "mailto:security@gantry.com",
    app: "https://app.gantry.com",
    appSignup: "https://app.gantry.com/signup",
    appLogin: "https://app.gantry.com/login",
    bookDemo: "/contact?intent=demo",
  },
} as const;

export const primaryNav: ReadonlyArray<NavGroup> = [
  {
    label: "Product",
    columns: [
      {
        heading: "Monetize",
        items: [
          {
            label: "Subscriptions",
            href: "/product/subscriptions",
            description: "Recurring plans with trials, proration & dunning.",
          },
          {
            label: "Usage Billing",
            href: "/product/usage-billing",
            description: "Meter tokens, calls, GB. Bill to the event.",
          },
          {
            label: "Seats & Teams",
            href: "/product/seats",
            description: "Pricing that scales with your customer's org.",
          },
          {
            label: "One-time & Add-ons",
            href: "/product/one-time",
            description: "License keys, downloads and à-la-carte upgrades.",
          },
        ],
      },
      {
        heading: "Operate",
        items: [
          {
            label: "Checkout",
            href: "/product/checkout",
            description:
              "Hosted, embeddable, drop-in. Localized in 22 languages.",
          },
          {
            label: "Tax & Compliance",
            href: "/product/tax",
            description: "We are merchant of record in 60+ jurisdictions.",
          },
          {
            label: "Customer Portal",
            href: "/product/portal",
            description: "Self-serve invoices, plan changes, downloads.",
          },
          {
            label: "Webhooks & API",
            href: "/docs/api",
            description: "REST + Webhooks built for production.",
          },
        ],
      },
    ],
  },
  {
    label: "Developers",
    columns: [
      {
        heading: "Build",
        items: [
          {
            label: "Documentation",
            href: "/docs",
            description: "Guides, recipes, and the full API reference.",
          },
          {
            label: "API Reference",
            href: "/docs/api",
            description: "Every endpoint, every field, every example.",
          },
          {
            label: "SDKs",
            href: "/docs/sdks",
            description: "TypeScript, Python, Go and a CLI.",
          },
          {
            label: "Changelog",
            href: "/changelog",
            description: "Weekly ships. Read every release.",
          },
        ],
      },
      {
        heading: "Help",
        items: [
          {
            label: "Status",
            href: "https://status.gantry.com",
            description: "Real-time uptime across regions.",
            external: true,
          },
          {
            label: "GitHub",
            href: "https://github.com/gantry/gantry",
            description: "Open source SDKs and examples.",
            external: true,
          },
          {
            label: "Discord",
            href: "https://discord.gg/gantry",
            description: "Talk to the team and other builders.",
            external: true,
          },
          {
            label: "Migration guide",
            href: "/docs/migrate",
            description: "Coming from Polar, Lemon Squeezy, or Stripe.",
          },
        ],
      },
    ],
  },
  {
    label: "Customers",
    href: "/customers",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Blog",
    href: "/blog",
  },
];

export type FooterColumn = {
  readonly heading: string;
  readonly items: ReadonlyArray<NavLink>;
};

export const footerColumns: ReadonlyArray<FooterColumn> = [
  {
    heading: "Product",
    items: [
      { label: "Subscriptions", href: "/product/subscriptions" },
      { label: "Usage billing", href: "/product/usage-billing" },
      { label: "Seats", href: "/product/seats" },
      { label: "Checkout", href: "/product/checkout" },
      { label: "Tax & MoR", href: "/product/tax" },
      { label: "Customer portal", href: "/product/portal" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "Developers",
    items: [
      { label: "Docs", href: "/docs" },
      { label: "API reference", href: "/docs/api" },
      { label: "SDKs", href: "/docs/sdks" },
      { label: "Webhooks", href: "/docs/webhooks" },
      { label: "Changelog", href: "/changelog" },
      { label: "Status", href: "https://status.gantry.com", external: true },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Customers", href: "/customers" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Brand", href: "/brand" },
    ],
  },
  {
    heading: "Resources",
    items: [
      { label: "Migration guide", href: "/docs/migrate" },
      { label: "Polar.sh alternative", href: "/compare/polar" },
      { label: "Stripe alternative", href: "/compare/stripe" },
      { label: "Lemon Squeezy alternative", href: "/compare/lemonsqueezy" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    heading: "Connect",
    items: [
      { label: "Contact us", href: "/contact" },
      {
        label: "Community",
        href: "https://discord.gg/gantry",
        external: true,
      },
      {
        label: "X (Twitter)",
        href: "https://twitter.com/gantry",
        external: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/gantry/gantry",
        external: true,
      },
    ],
  },
];

export const footerLegal: ReadonlyArray<NavLink> = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "DPA", href: "/legal/dpa" },
];
