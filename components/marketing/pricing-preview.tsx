import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import { Section } from "./section";
import { SectionHeading } from "./section-heading";

type Plan = {
  readonly name: string;
  readonly tagline: string;
  readonly price: string;
  readonly fee: string;
  readonly features: ReadonlyArray<string>;
  readonly cta: string;
  readonly href: string;
  readonly highlighted?: boolean;
};

export const plans: ReadonlyArray<Plan> = [
  {
    name: "Starter",
    tagline: "For founders shipping their first paid product.",
    price: "$0",
    fee: "4% + $0.40 per successful charge",
    features: [
      "Hosted checkout & customer portal",
      "Subscriptions, one-time, usage",
      "Merchant of record in 60+ regions",
      "Webhooks, SDKs and CLI",
      "Email support",
    ],
    cta: "Start for free",
    href: "https://app.gantry.com/signup",
  },
  {
    name: "Growth",
    tagline: "Best for teams with consistent paid revenue.",
    price: "$99",
    fee: "3% + $0.30 per successful charge",
    features: [
      "Everything in Starter",
      "Multi-product pricing & coupons",
      "Multi-currency & local methods",
      "Sandbox environments + audit log",
      "Priority Slack support",
    ],
    cta: "Start 14-day trial",
    href: "https://app.gantry.com/signup?plan=growth",
    highlighted: true,
  },
  {
    name: "Scale",
    tagline: "For platforms processing $1M+ ARR.",
    price: "Custom",
    fee: "Volume-based, from 1.9% + $0.10",
    features: [
      "Everything in Growth",
      "Connect: payouts to your sellers",
      "Custom contracts & MSAs",
      "Dedicated solutions engineer",
      "99.99% SLA · 24/7 support",
    ],
    cta: "Talk to sales",
    href: "/contact?intent=sales",
  },
];

export function PricingPreview() {
  return (
    <Section spacing="loose" className="border-t border-border/60">
      <SectionHeading
        eyebrow="Pricing"
        title="Simple pricing. Pay only when you get paid."
        description="No platform fees, no monthly minimums on Starter. Gantry takes a percent of revenue we actually process for you — and it scales down as you scale up."
      />

      <div className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </div>

      <p className="mt-6 text-center text-[12.5px] text-muted-foreground">
        Open-source startups & student projects ship free up to $50k/year.{" "}
        <Link
          href="/pricing#startups"
          className="text-foreground hover:underline"
        >
          See the program →
        </Link>
      </p>
    </Section>
  );
}

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col gap-6 rounded-xl border border-border bg-surface p-7",
        plan.highlighted && "border-foreground/20 bg-surface-elevated/60",
      )}
    >
      {plan.highlighted ? (
        <Badge
          variant="default"
          className="absolute -top-3 left-7 bg-foreground text-background border-transparent"
        >
          Most popular
        </Badge>
      ) : null}
      <div className="flex flex-col gap-1.5">
        <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
          {plan.name}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {plan.tagline}
        </p>
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-heading text-4xl font-semibold tracking-tight text-foreground">
          {plan.price}
          {plan.price.startsWith("$") && plan.price !== "$0" ? (
            <span className="text-base font-normal text-muted-foreground">
              /mo
            </span>
          ) : null}
        </p>
        <p className="text-[12.5px] text-muted-foreground">{plan.fee}</p>
      </div>

      <Button
        asChild
        size="lg"
        className={cn(
          plan.highlighted
            ? "bg-foreground text-background hover:bg-foreground/90"
            : "",
        )}
        variant={plan.highlighted ? "default" : "outline"}
      >
        <a href={plan.href}>
          {plan.cta} <ArrowRight />
        </a>
      </Button>

      <ul className="flex flex-col gap-2.5 border-t border-border pt-5 text-sm">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-foreground/85">
            <Check className="mt-0.5 size-4 text-foreground" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
    </article>
  );
}
