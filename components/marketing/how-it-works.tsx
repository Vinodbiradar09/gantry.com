import * as React from "react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Section } from "./section";
import { SectionHeading } from "./section-heading";

type Step = {
  readonly n: string;
  readonly title: string;
  readonly description: string;
  readonly visual: React.ReactNode;
};

const steps: ReadonlyArray<Step> = [
  {
    n: "01",
    title: "Install",
    description:
      "Drop in the SDK and authenticate. Gantry's CLI scaffolds your config, types, and environment in seconds — and your editor lights up with strict types end-to-end.",
    visual: <InstallScene />,
  },
  {
    n: "02",
    title: "Integrate",
    description:
      "One line for hosted checkout. Drop in our embeddable widget. Or go fully headless. Apple Pay, Google Pay, and 14 cards work out of the box, in 22 languages.",
    visual: <IntegrateScene />,
  },
  {
    n: "03",
    title: "Ship",
    description:
      "Tax, fraud, dunning, refunds, disputes, payouts — Gantry quietly handles every boring thing on your behalf. You watch revenue land in real time.",
    visual: <ShipScene />,
  },
];

export function HowItWorks() {
  return (
    <Section spacing="loose" className="border-t border-border/60">
      <SectionHeading
        eyebrow="How it works"
        title="From npm install to first charge in an hour."
        description="No setup calls. No migration weekends. Three steps, in any stack."
      />

      <div className="mt-12 flex flex-col">
        {steps.map((step, i) => (
          <StepRow
            key={step.n}
            step={step}
            reverse={i % 2 === 1}
            withTopBorder={i > 0}
          />
        ))}
      </div>
    </Section>
  );
}

function StepRow({
  step,
  reverse,
  withTopBorder,
}: {
  step: Step;
  reverse: boolean;
  withTopBorder: boolean;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24",
        withTopBorder && "border-t border-border/60",
      )}
    >
      <div className={cn("flex flex-col gap-5", reverse && "lg:order-2")}>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          Step {step.n}
        </span>
        <h3 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-[2.4rem]">
          {step.title}
        </h3>
        <div className="h-px w-10 bg-foreground/30" />
        <p className="max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground">
          {step.description}
        </p>
      </div>
      <div className={cn("min-w-0", reverse && "lg:order-1")}>
        {step.visual}
      </div>
    </div>
  );
}

function InstallScene() {
  return (
    <Window kind="terminal" title="~/mothership" caption="zsh">
      <pre className="px-5 py-4 font-mono text-[12.5px] leading-[1.85] text-foreground/90">
        <Line>
          <Prompt /> pnpm add @gantry/sdk
        </Line>
        <Line muted>Resolved 142 packages in 1.2s</Line>
        <Line ok>+ @gantry/sdk 2.1.0</Line>
        <Line>{"\u00A0"}</Line>
        <Line>
          <Prompt /> npx @gantry/sdk init
        </Line>
        <Line ok>✓ Wrote app/lib/gantry.ts</Line>
        <Line ok>✓ Added GANTRY_SECRET_KEY to .env.local</Line>
        <Line ok>✓ Generated .gantry/types.d.ts</Line>
        <Line>{"\u00A0"}</Line>
        <Line>
          <Prompt /> pnpm dev
        </Line>
        <Line>
          <span className="text-foreground">▲</span>
          <span className="text-muted-foreground">
            {" "}
            Gantry SDK · v2.1.0 · live mode
          </span>
        </Line>
        <Line muted>ready · http://localhost:3000</Line>
        <Line>
          <Prompt />
          <span className="ml-1 inline-block h-[0.85em] w-[0.5em] translate-y-px bg-foreground/85" />
        </Line>
      </pre>
    </Window>
  );
}

function IntegrateScene() {
  return (
    <Window kind="browser" url="mothership.ai/checkout">
      <div className="px-6 py-5 sm:px-7">
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div className="min-w-0">
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
              Subscribe to
            </p>
            <p className="mt-1.5 font-heading text-base font-semibold tracking-tight text-foreground">
              Mothership Pro · annual
            </p>
            <p className="mt-0.5 text-[11.5px] text-muted-foreground">
              Billed yearly · cancel anytime
            </p>
          </div>
          <div className="text-right">
            <p className="font-heading text-2xl font-semibold tracking-[-0.015em] text-foreground">
              $348.00
            </p>
            <p className="text-[11px] text-muted-foreground">$29 / mo</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-[11.5px]">
          <div className="rounded-md border border-border bg-surface-elevated px-3 py-2 text-center text-muted-foreground">
            Apple Pay
          </div>
          <div className="rounded-md border border-border bg-surface-elevated px-3 py-2 text-center text-muted-foreground">
            G Pay
          </div>
          <div className="rounded-md border-2 border-foreground/80 bg-foreground/[0.06] px-3 py-2 text-center font-medium text-foreground">
            Card
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-2">
          <FormField label="Card number">
            <span className="font-mono text-[12px] text-foreground/85">
              4242 4242 4242 4242
            </span>
          </FormField>
          <div className="grid grid-cols-3 gap-2">
            <FormField label="Expiry">
              <span className="font-mono text-[11.5px] text-muted-foreground">
                04 / 29
              </span>
            </FormField>
            <FormField label="CVC">
              <span className="font-mono text-[11.5px] text-muted-foreground">
                ···
              </span>
            </FormField>
            <FormField label="ZIP">
              <span className="font-mono text-[11.5px] text-muted-foreground">
                94104
              </span>
            </FormField>
          </div>
          <FormField label="Email">
            <span className="text-[11.5px] text-foreground/85">
              alex@mothership.ai
            </span>
          </FormField>
        </div>

        <div className="mt-4 grid w-full place-items-center rounded-md bg-foreground py-2.5 text-[13px] font-medium text-background">
          Pay $348.00
        </div>

        <p className="mt-3 text-center text-[10.5px] text-muted-foreground">
          Powered by Gantry — tax included where required
        </p>
      </div>
    </Window>
  );
}

function ShipScene() {
  const events: ReadonlyArray<{
    amount: string;
    customer: string;
    plan: string;
    time: string;
  }> = [
    {
      amount: "$240.00",
      customer: "alex@mothership.ai",
      plan: "Pro · monthly",
      time: "2m",
    },
    {
      amount: "$48.00",
      customer: "jin@northpine",
      plan: "Pro · monthly",
      time: "4m",
    },
    {
      amount: "$1,142.84",
      customer: "lumen.studio",
      plan: "Usage · tokens",
      time: "8m",
    },
    {
      amount: "$3,600.00",
      customer: "stripeful.com",
      plan: "Scale · annual",
      time: "14m",
    },
    {
      amount: "$240.00",
      customer: "daniel@quartz",
      plan: "Pro · monthly",
      time: "22m",
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/30 ring-1 ring-white/5">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Badge variant="live" size="sm" className="gap-1">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Live
          </Badge>
          <span className="text-[12px] font-medium text-foreground">
            Activity
          </span>
        </div>
        <span className="font-mono text-[10.5px] text-muted-foreground">
          events.gantry.com
        </span>
      </div>

      <div className="grid grid-cols-[1fr_auto] items-end gap-6 border-b border-border px-5 py-5">
        <div>
          <p className="text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
            Today
          </p>
          <p className="mt-1.5 font-heading text-2xl font-semibold tracking-[-0.015em] text-foreground">
            $24,180.00
          </p>
          <p className="mt-0.5 text-[11px] text-emerald-400/80">↑ 24% vs avg</p>
        </div>
        <Sparkline />
      </div>

      <ul className="divide-y divide-border">
        {events.map((e) => (
          <li
            key={e.customer + e.time}
            className="grid grid-cols-[auto_1fr_auto] items-center gap-3 px-5 py-2.5 text-[12px]"
          >
            <span className="size-1.5 rounded-full bg-emerald-400/80" />
            <div className="flex min-w-0 items-baseline gap-3">
              <span className="font-mono text-foreground">{e.amount}</span>
              <span className="truncate text-muted-foreground">
                {e.customer}
              </span>
              <span className="hidden text-muted-foreground/60 sm:inline">
                {e.plan}
              </span>
            </div>
            <span className="font-mono text-[10.5px] text-muted-foreground/60">
              {e.time}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Window({
  kind,
  url,
  title,
  caption,
  children,
}: {
  kind: "terminal" | "browser";
  url?: string;
  title?: string;
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/30 ring-1 ring-white/5",
        kind === "terminal" ? "bg-[oklch(0.13_0.005_264)]" : "bg-surface",
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-elevated/30 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-rose-400/55" />
          <span className="size-2.5 rounded-full bg-amber-400/55" />
          <span className="size-2.5 rounded-full bg-emerald-400/55" />
        </div>
        {kind === "browser" ? (
          <div className="ml-1 flex flex-1 items-center gap-1.5 rounded-md bg-surface px-2.5 py-1 text-[11px] text-muted-foreground">
            <LockGlyph />
            <span className="font-mono">{url}</span>
          </div>
        ) : (
          <>
            <span className="ml-2 font-mono text-[11px] text-muted-foreground">
              {title}
            </span>
            <span className="ml-auto text-[10.5px] text-muted-foreground/60">
              {caption}
            </span>
          </>
        )}
      </div>
      {children}
    </div>
  );
}

function Prompt() {
  return <span className="text-emerald-400/80">$</span>;
}

function Line({
  children,
  muted,
  ok,
}: {
  children: React.ReactNode;
  muted?: boolean;
  ok?: boolean;
}) {
  return (
    <div
      className={cn(
        muted && "text-muted-foreground/70",
        ok && "text-emerald-400/80",
      )}
    >
      {children}
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1 rounded-md border border-border bg-surface px-3 py-1.5">
      <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70">
        {label}
      </span>
      {children}
    </label>
  );
}

function LockGlyph() {
  return (
    <svg
      viewBox="0 0 12 12"
      width="10"
      height="10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className="text-emerald-400/80"
      aria-hidden
    >
      <rect x="2.5" y="5.5" width="7" height="5" rx="1" />
      <path d="M 4 5.5 V 4 a 2 2 0 1 1 4 0 V 5.5" />
    </svg>
  );
}

function Sparkline() {
  return (
    <svg
      viewBox="0 0 140 44"
      className="h-11 w-36 text-foreground/75"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M 0 34 L 14 28 L 28 30 L 42 22 L 56 25 L 70 17 L 84 19 L 98 12 L 112 14 L 126 7 L 140 5" />
    </svg>
  );
}
