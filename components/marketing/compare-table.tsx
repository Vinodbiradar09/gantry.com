import { Check, Minus, X } from "lucide-react";

import { Section } from "./section";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

type CellValue =
  | "yes"
  | "no"
  | "partial"
  | (string & { readonly __literal?: never });

type CompareRow = {
  readonly capability: string;
  readonly gantry: CellValue;
  readonly polar: CellValue;
  readonly lemon: CellValue;
  readonly stripe: CellValue;
};

const rows: ReadonlyArray<CompareRow> = [
  {
    capability: "Merchant of record",
    gantry: "yes",
    polar: "yes",
    lemon: "yes",
    stripe: "no",
  },
  {
    capability: "Programmable usage billing",
    gantry: "yes",
    polar: "no",
    lemon: "no",
    stripe: "yes",
  },
  {
    capability: "Seats / per-user pricing",
    gantry: "yes",
    polar: "yes",
    lemon: "no",
    stripe: "partial",
  },
  {
    capability: "Embeddable customer portal",
    gantry: "yes",
    polar: "partial",
    lemon: "partial",
    stripe: "yes",
  },
  {
    capability: "Multi-currency presentment",
    gantry: "yes",
    polar: "partial",
    lemon: "no",
    stripe: "yes",
  },
  {
    capability: "Idempotent, signed webhooks",
    gantry: "yes",
    polar: "yes",
    lemon: "yes",
    stripe: "yes",
  },
  {
    capability: "Typed SDKs (TS / Py / Go)",
    gantry: "yes",
    polar: "partial",
    lemon: "no",
    stripe: "yes",
  },
  {
    capability: "Free for OSS / students",
    gantry: "yes",
    polar: "no",
    lemon: "no",
    stripe: "no",
  },
  {
    capability: "Per-charge fee",
    gantry: "1.9–4%",
    polar: "4%+",
    lemon: "5%+",
    stripe: "2.9%",
  },
];

export function CompareTable() {
  return (
    <Section spacing="loose" className="border-t border-border/60">
      <SectionHeading
        eyebrow="Gantry vs. the rest"
        title="Why teams switch to Gantry."
        description="A side-by-side of where each platform sits today. We keep this table accurate; spot something off, open a PR — it lives in our repo."
      />

      <div className="mt-12 overflow-hidden rounded-xl border border-border bg-surface">
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] border-b border-border bg-surface-elevated/50 text-[12px] font-medium text-muted-foreground">
          <div className="px-5 py-3">Capability</div>
          <div className="border-l border-border px-5 py-3 text-foreground">
            Gantry
          </div>
          <div className="border-l border-border px-5 py-3">Polar.sh</div>
          <div className="border-l border-border px-5 py-3">Lemon Squeezy</div>
          <div className="border-l border-border px-5 py-3">Stripe</div>
        </div>
        <div className="divide-y divide-border">
          {rows.map((r) => (
            <div
              key={r.capability}
              className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] text-[13.5px]"
            >
              <div className="px-5 py-3.5 text-foreground/90">
                {r.capability}
              </div>
              <CompareCell value={r.gantry} highlight />
              <CompareCell value={r.polar} />
              <CompareCell value={r.lemon} />
              <CompareCell value={r.stripe} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function CompareCell({
  value,
  highlight,
}: {
  value: CellValue;
  highlight?: boolean;
}) {
  const isString = value !== "yes" && value !== "no" && value !== "partial";
  return (
    <div
      className={cn(
        "flex items-center gap-2 border-l border-border px-5 py-3.5",
        highlight && "bg-foreground/[0.025]",
      )}
    >
      {isString ? (
        <span className="font-mono text-[12.5px] text-foreground/90">
          {value}
        </span>
      ) : value === "yes" ? (
        <>
          <span className="grid size-5 place-items-center rounded-full bg-foreground/15 text-foreground">
            <Check className="size-3" strokeWidth={2.5} />
          </span>
          <span className="text-[12.5px] text-foreground/85">Yes</span>
        </>
      ) : value === "partial" ? (
        <>
          <span className="grid size-5 place-items-center rounded-full bg-foreground/[0.08] text-muted-foreground">
            <Minus className="size-3" strokeWidth={2.5} />
          </span>
          <span className="text-[12.5px] text-muted-foreground">Partial</span>
        </>
      ) : (
        <>
          <span className="grid size-5 place-items-center rounded-full bg-foreground/[0.04] text-muted-foreground/60">
            <X className="size-3" strokeWidth={2.5} />
          </span>
          <span className="text-[12.5px] text-muted-foreground">No</span>
        </>
      )}
    </div>
  );
}
