import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Section } from "./section";
import { SectionHeading } from "./section-heading";

const faqs = [
  {
    q: "How is Gantry different from Polar.sh, Lemon Squeezy, or Stripe?",
    a: "Gantry is built ground-up as a merchant of record for software — like Polar and Lemon Squeezy — but with the developer experience and uptime guarantees of Stripe. We unify subscriptions, usage billing, seats, and global checkout in one API; Polar punts on usage billing, Lemon Squeezy lacks programmable meters, and Stripe forces you to be the merchant of record yourself.",
  },
  {
    q: "What does it mean that Gantry is the 'merchant of record'?",
    a: "We are the legal seller of your product to your customer. That means we collect, file, and remit sales tax, VAT, and GST in 60+ jurisdictions; we handle PCI compliance, fraud, chargebacks and refunds; and your customers see Gantry on their statement (you can co-brand). You stay focused on building the product.",
  },
  {
    q: "How do I migrate from Polar / Stripe / Lemon Squeezy?",
    a: "We provide first-class importers for customers, subscriptions, plans, payment methods, and webhook history. Most teams complete a migration in a single afternoon; for larger volumes our solutions engineering team will run the migration with you.",
  },
  {
    q: "Do you support usage-based / metered billing?",
    a: "Yes. Define a meter once (tokens, calls, GB-hours, anything) and stream events to /v1/events. We handle aggregation, plan tiers, overages, prepaid commits, and invoice rendering — including detailed line items your customers can drill into.",
  },
  {
    q: "What's your uptime SLA?",
    a: "Gantry runs in three regions with active-active replication. Our public SLA is 99.99% on Scale, and we publish real-time uptime at status.gantry.com. Trailing 90-day uptime is currently 99.99%.",
  },
  {
    q: "Are you SOC 2 / GDPR / PCI compliant?",
    a: "Yes — SOC 2 Type II, PCI DSS Level 1 service provider, GDPR, and CCPA. We're happy to share our audit reports under NDA. Subprocessors are listed at /legal/subprocessors.",
  },
  {
    q: "Can I self-host Gantry?",
    a: "Self-hosted Gantry is on the roadmap for late 2025, restricted to internal/test mode. Production traffic must run through our regulated infrastructure because we are the merchant of record on your behalf.",
  },
];

export function Faq() {
  return (
    <Section
      spacing="loose"
      className="border-t border-border/60"
      width="narrow"
    >
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently asked."
        description="Still have a question? Email hi@gantry.com or join our Discord — a real engineer is on call."
        align="left"
      />
      <div className="mt-10">
        <Accordion type="single" collapsible defaultValue="0">
          {faqs.map((f, i) => (
            <AccordionItem value={String(i)} key={f.q}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
