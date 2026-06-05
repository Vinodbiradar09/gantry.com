import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FinalCta } from "@/components/marketing/cta";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { siteConfig } from "@/lib/site";
import { getProductBySlug, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.title,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      <PageHero
        eyebrow={product.eyebrow}
        title={product.title}
        description={product.description}
      >
        <div className="mt-4 flex flex-col items-start gap-2.5 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-foreground text-background hover:bg-foreground/90"
          >
            <a href={siteConfig.links.appSignup}>
              Get started <ArrowRight />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/docs">Read the docs</Link>
          </Button>
        </div>
      </PageHero>

      <Section spacing="loose">
        <SectionHeading
          eyebrow={product.tagline}
          title="Built for production from day one."
          description="Every Gantry surface ships with the same engineering posture: strict types, idempotent endpoints, signed webhooks, and a customer portal that absorbs the long tail of edge cases your team would otherwise own."
        />

        <div className="mt-12 grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {product.features.map((f) => (
            <article
              key={f.title}
              className="flex flex-col p-8 sm:p-10 lg:p-12"
            >
              <h3 className="font-heading text-[1.55rem] font-semibold leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[1.7rem]">
                {f.title}
              </h3>
              <div className="mt-5 h-px w-10 bg-foreground/30" />
              <p className="mt-5 max-w-md text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
                {f.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              At a glance
            </p>
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              Everything you need, nothing you don&apos;t.
            </h2>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              The capabilities every team running this surface in production
              ends up needing — bundled in, not bolted on.
            </p>
          </div>
          <ul className="flex flex-col gap-3">
            {product.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 border-b border-border/60 pb-3 last:border-b-0 last:pb-0"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-foreground" />
                <span className="text-[15px] leading-relaxed text-foreground/85">
                  {b}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
