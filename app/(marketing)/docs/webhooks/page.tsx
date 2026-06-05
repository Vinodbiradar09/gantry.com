import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Webhooks",
  description:
    "Signed, idempotent, replay-safe webhooks for every Gantry event.",
};

const events = [
  { name: "checkout.session.completed", group: "Checkout" },
  { name: "checkout.session.expired", group: "Checkout" },
  { name: "subscription.created", group: "Subscriptions" },
  { name: "subscription.renewed", group: "Subscriptions" },
  { name: "subscription.canceled", group: "Subscriptions" },
  { name: "subscription.paused", group: "Subscriptions" },
  { name: "payment.succeeded", group: "Payments" },
  { name: "payment.failed", group: "Payments" },
  { name: "payment.refunded", group: "Payments" },
  { name: "invoice.finalized", group: "Invoices" },
  { name: "invoice.paid", group: "Invoices" },
  { name: "usage.threshold.reached", group: "Usage" },
  { name: "dispute.opened", group: "Disputes" },
  { name: "dispute.lost", group: "Disputes" },
  { name: "dispute.won", group: "Disputes" },
  { name: "payout.created", group: "Payouts" },
];

export default function WebhooksPage() {
  return (
    <>
      <PageHero
        eyebrow="Webhooks"
        title="Webhooks you can trust at 3am."
        description="Every event is signed, every delivery is retried with exponential backoff, every payload carries an idempotency token so your handler can be safely re-run."
        size="compact"
      />

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Verifying
            </p>
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              Always verify the signature.
            </h2>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              Each delivery includes a{" "}
              <span className="font-mono text-foreground">
                Gantry-Signature
              </span>{" "}
              header containing a timestamp and an HMAC-SHA256 of the raw
              body. Reject any request older than five minutes or with a
              mismatched signature.
            </p>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              Our SDKs ship a{" "}
              <span className="font-mono text-foreground">
                verifyWebhook(req)
              </span>{" "}
              helper that does the constant-time compare for you.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-[oklch(0.155_0.005_264)] p-5 font-mono text-[12.5px] leading-[1.85]">
            <p>
              <span className="text-[oklch(0.78_0.14_290)]">import</span>
              {" { "}
              <span className="text-[oklch(0.85_0.13_60)]">verifyWebhook</span>
              {" } "}
              <span className="text-[oklch(0.78_0.14_290)]">from</span>{" "}
              <span className="text-[oklch(0.82_0.14_140)]">
                &apos;@gantry/sdk/webhooks&apos;
              </span>
            </p>
            <p>&nbsp;</p>
            <p>
              <span className="text-[oklch(0.78_0.14_290)]">export</span>{" "}
              <span className="text-[oklch(0.78_0.14_290)]">async</span>{" "}
              <span className="text-[oklch(0.78_0.14_290)]">function</span>{" "}
              <span className="text-[oklch(0.85_0.13_60)]">POST</span>(req)
              {" {"}
            </p>
            <p>
              {"  "}
              <span className="text-[oklch(0.78_0.14_290)]">const</span>{" "}
              event ={" "}
              <span className="text-[oklch(0.78_0.14_290)]">await</span>{" "}
              <span className="text-[oklch(0.85_0.13_60)]">verifyWebhook</span>
              (req)
            </p>
            <p>
              {"  "}
              <span className="text-[oklch(0.78_0.14_290)]">if</span> (event.
              <span className="text-[oklch(0.85_0.13_60)]">type</span>
              {" === "}
              <span className="text-[oklch(0.82_0.14_140)]">
                &apos;subscription.renewed&apos;
              </span>
              {") {"}
            </p>
            <p>
              {"    "}
              <span className="text-[oklch(0.78_0.14_290)]">await</span>{" "}
              <span className="text-[oklch(0.85_0.13_60)]">grantAccess</span>
              (event.data.customer)
            </p>
            <p>{"  }"}</p>
            <p>{"}"}</p>
          </div>
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          Delivery
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          What you get with every event.
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              t: "Idempotency tokens",
              b: "Every payload includes an event id so your handler can be safely re-run.",
            },
            {
              t: "Exponential retries",
              b: "Failed deliveries retry on 1m, 5m, 30m, 2h, 6h, 24h. We give up after seven days.",
            },
            {
              t: "Replay UI",
              b: "Replay any event from the dashboard or API. Useful for migrations and bug fixes.",
            },
            {
              t: "Targeted endpoints",
              b: "Filter to specific event types per endpoint. Multiple endpoints per account.",
            },
            {
              t: "Test mode parity",
              b: "Test events are emitted from sandbox the same way live events are.",
            },
            {
              t: "Inline observability",
              b: "Per-endpoint health, p95 latency and last failure visible in the dashboard.",
            },
          ].map((f) => (
            <div
              key={f.t}
              className="rounded-lg border border-border bg-surface-elevated/40 p-5"
            >
              <h3 className="font-heading text-[15px] font-semibold tracking-[-0.005em] text-foreground">
                {f.t}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                {f.b}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          Event catalog
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          Sixteen event types, one shape.
        </h2>
        <ul className="mt-10 grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-2 sm:divide-x">
          {events.map((e, i) => (
            <li
              key={e.name}
              className={
                "flex items-center justify-between gap-3 px-5 py-3 " +
                (i % 2 === 1 ? "sm:border-b sm:border-border" : "")
              }
            >
              <span className="font-mono text-[12.5px] text-foreground">
                {e.name}
              </span>
              <Badge variant="outline" size="sm">
                {e.group}
              </Badge>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
