import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";

import { Container } from "@/components/marketing/container";
import { Section } from "@/components/marketing/section";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Field notes from the Gantry team — engineering deep-dives, product launches, and the occasional opinion on the payments industry.",
};

type Post = {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly date: string;
  readonly readTime: string;
  readonly category: "Engineering" | "Product" | "Company" | "Industry";
  readonly author: { readonly name: string; readonly role: string };
  readonly featured?: boolean;
};

const posts: ReadonlyArray<Post> = [
  {
    slug: "usage-billing-2-0",
    title: "Usage billing 2.0: bill any event, in any currency",
    excerpt:
      "We rebuilt our metering pipeline on top of a column-store with hot-tier ingest. Here's how we made it boringly fast.",
    date: "2025-05-12",
    readTime: "9 min",
    category: "Product",
    author: { name: "Sasha Lin", role: "Founding engineer" },
    featured: true,
  },
  {
    slug: "merchant-of-record-explained",
    title: "Merchant of record, in plain English",
    excerpt:
      "What it actually means when a payments platform calls itself an MoR — and why it matters for you, your tax bill, and your runway.",
    date: "2025-05-04",
    readTime: "7 min",
    category: "Industry",
    author: { name: "Priya Mehta", role: "Head of compliance" },
  },
  {
    slug: "polar-to-gantry-migration",
    title: "Migrating from Polar.sh to Gantry in a weekend",
    excerpt:
      "A real walkthrough of porting subscriptions, customers, and webhooks. Includes the SQL.",
    date: "2025-04-22",
    readTime: "12 min",
    category: "Engineering",
    author: { name: "Daniel Brooks", role: "Solutions" },
  },
  {
    slug: "98-conversion-checkout",
    title: "Designing a 98% completion checkout",
    excerpt:
      "The trade-offs we made, the patterns we threw out, and the four micro-interactions that moved the needle most.",
    date: "2025-04-08",
    readTime: "8 min",
    category: "Product",
    author: { name: "Ana Vidal", role: "Design" },
  },
  {
    slug: "we-raised-our-series-a",
    title: "We raised our Series A to put Gantry in every dev's stack",
    excerpt:
      "What we're investing in next, and a thank-you to the 3,800 builders who shipped with us in our first 12 months.",
    date: "2025-03-30",
    readTime: "4 min",
    category: "Company",
    author: { name: "Kai Russell", role: "CEO" },
  },
  {
    slug: "webhooks-deserve-better",
    title: "Webhooks deserve better",
    excerpt:
      "Idempotency keys, replay protection, and signed headers — the boring details that decide whether you sleep through the night.",
    date: "2025-03-12",
    readTime: "11 min",
    category: "Engineering",
    author: { name: "Jin Park", role: "Platform" },
  },
];

export default function BlogPage() {
  const [hero, ...rest] = posts;
  if (!hero) return null;

  return (
    <>
      <section className="relative border-b border-border/60">
        <Container>
          <div className="flex flex-col items-start gap-5 py-20 sm:py-24">
            <Badge variant="outline">The Gantry blog</Badge>
            <h1 className="font-heading max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-foreground sm:text-6xl">
              Field notes from the team building Gantry.
            </h1>
            <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Engineering deep-dives, product launches, and the occasional
              opinion on the state of the payments industry.
            </p>
          </div>
        </Container>
      </section>

      <Section spacing="default">
        <Link
          href={`/blog/${hero.slug}`}
          className="group grid grid-cols-1 gap-8 rounded-2xl border border-border bg-surface p-2 transition-colors hover:border-foreground/20 lg:grid-cols-2"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface-elevated">
            <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_30%_30%,oklch(1_0_0_/_0.06),transparent)]" />
            <span className="absolute left-4 top-4">
              <Badge variant="outline">{hero.category}</Badge>
            </span>
            <span className="absolute bottom-4 right-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 font-mono text-[11px] text-foreground/85 backdrop-blur">
              FEATURED
            </span>
          </div>
          <div className="flex flex-col justify-center gap-5 p-5 sm:p-8">
            <div className="flex items-center gap-3 text-[12px] text-muted-foreground">
              <Calendar className="size-3" />
              <time dateTime={hero.date}>{formatDate(hero.date)}</time>
              <span>·</span>
              <span>{hero.readTime} read</span>
            </div>
            <h2 className="font-heading text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
              {hero.title}
            </h2>
            <p className="text-pretty text-base leading-relaxed text-muted-foreground">
              {hero.excerpt}
            </p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[12.5px] text-muted-foreground">
                {hero.author.name} · {hero.author.role}
              </span>
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </div>
        </Link>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col rounded-xl border border-border bg-surface transition-colors hover:border-foreground/20"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative flex aspect-[16/10] items-end overflow-hidden rounded-t-xl bg-surface-elevated p-4"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 opacity-60 bg-[radial-gradient(70%_60%_at_70%_30%,oklch(1_0_0_/_0.05),transparent)]"
                />
                <span className="relative">
                  <Badge variant="outline">{post.category}</Badge>
                </span>
              </Link>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground group-hover:text-foreground">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-[12px] text-muted-foreground">
                  <span>{post.author.name}</span>
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
