import { FileText, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

import { Section } from "./section";
import { SectionHeading } from "./section-heading";

type Token = { readonly text: string; readonly className?: string };
type DiffStatus = "remove" | "add" | "context" | "empty";
type DiffLine = {
  readonly status: DiffStatus;
  readonly tokens: ReadonlyArray<Token>;
};

const k = "text-[oklch(0.78_0.14_290)]"; // keyword
const s = "text-[oklch(0.82_0.14_140)]"; // string
const f = "text-[oklch(0.85_0.13_60)]"; // function / member
const t = "text-[oklch(0.82_0.13_200)]"; // type / module
const c = "text-muted-foreground"; // comment
const p = "text-foreground/85"; // plain

const before: ReadonlyArray<DiffLine> = [
  {
    status: "remove",
    tokens: [
      { text: "import", className: k },
      { text: " ", className: p },
      { text: "Stripe", className: t },
      { text: " ", className: p },
      { text: "from", className: k },
      { text: " ", className: p },
      { text: "'stripe'", className: s },
    ],
  },
  { status: "context", tokens: [] },
  {
    status: "remove",
    tokens: [
      { text: "const", className: k },
      { text: " stripe ", className: p },
      { text: "=", className: k },
      { text: " ", className: p },
      { text: "new", className: k },
      { text: " ", className: p },
      { text: "Stripe", className: t },
      { text: "(", className: p },
      { text: "process", className: t },
      { text: ".env.", className: p },
      { text: "STRIPE_KEY", className: f },
      { text: "!)", className: p },
    ],
  },
  { status: "context", tokens: [] },
  {
    status: "context",
    tokens: [
      { text: "// Bill the customer for tokens consumed", className: c },
    ],
  },
  {
    status: "remove",
    tokens: [
      { text: "await", className: k },
      { text: " stripe.", className: p },
      { text: "subscriptionItems", className: f },
      { text: ".", className: p },
      { text: "createUsageRecord", className: f },
      { text: "(", className: p },
    ],
  },
  {
    status: "remove",
    tokens: [
      { text: "  subscriptionItem", className: p },
      { text: ".", className: p },
      { text: "id", className: f },
      { text: ",", className: p },
    ],
  },
  { status: "remove", tokens: [{ text: "  {", className: p }] },
  {
    status: "remove",
    tokens: [
      { text: "    quantity", className: f },
      { text: ": ", className: p },
      { text: "tokens", className: p },
      { text: ",", className: p },
    ],
  },
  {
    status: "remove",
    tokens: [
      { text: "    timestamp", className: f },
      { text: ": ", className: p },
      { text: "Math", className: t },
      { text: ".", className: p },
      { text: "floor", className: f },
      { text: "(", className: p },
      { text: "Date", className: t },
      { text: ".", className: p },
      { text: "now", className: f },
      { text: "() / ", className: p },
      { text: "1000", className: k },
      { text: "),", className: p },
    ],
  },
  {
    status: "remove",
    tokens: [
      { text: "    action", className: f },
      { text: ": ", className: p },
      { text: "'increment'", className: s },
      { text: ",", className: p },
    ],
  },
  { status: "remove", tokens: [{ text: "  },", className: p }] },
  { status: "remove", tokens: [{ text: ")", className: p }] },
];

const after: ReadonlyArray<DiffLine> = [
  {
    status: "add",
    tokens: [
      { text: "import", className: k },
      { text: " { ", className: p },
      { text: "Gantry", className: t },
      { text: " } ", className: p },
      { text: "from", className: k },
      { text: " ", className: p },
      { text: "'@gantry/sdk'", className: s },
    ],
  },
  { status: "context", tokens: [] },
  {
    status: "add",
    tokens: [
      { text: "const", className: k },
      { text: " gantry ", className: p },
      { text: "=", className: k },
      { text: " ", className: p },
      { text: "new", className: k },
      { text: " ", className: p },
      { text: "Gantry", className: t },
      { text: "({ ", className: p },
      { text: "apiKey", className: f },
      { text: ": ", className: p },
      { text: "process", className: t },
      { text: ".env.", className: p },
      { text: "GANTRY_KEY", className: f },
      { text: " })", className: p },
    ],
  },
  { status: "context", tokens: [] },
  {
    status: "context",
    tokens: [
      { text: "// Bill the customer for tokens consumed", className: c },
    ],
  },
  {
    status: "add",
    tokens: [
      { text: "await", className: k },
      { text: " gantry.", className: p },
      { text: "events", className: f },
      { text: ".", className: p },
      { text: "ingest", className: f },
      { text: "({", className: p },
    ],
  },
  {
    status: "add",
    tokens: [
      { text: "  meter", className: f },
      { text: ": ", className: p },
      { text: "'tokens.in'", className: s },
      { text: ",", className: p },
    ],
  },
  {
    status: "add",
    tokens: [
      { text: "  customer", className: f },
      { text: ": ", className: p },
      { text: "user", className: p },
      { text: ".", className: p },
      { text: "id", className: f },
      { text: ",", className: p },
    ],
  },
  {
    status: "add",
    tokens: [
      { text: "  value", className: f },
      { text: ": ", className: p },
      { text: "tokens", className: p },
      { text: ",", className: p },
    ],
  },
  { status: "add", tokens: [{ text: "})", className: p }] },
  { status: "empty", tokens: [] },
  { status: "empty", tokens: [] },
  { status: "empty", tokens: [] },
];

export function CodeShowcase() {
  return (
    <Section spacing="loose">
      <SectionHeading
        eyebrow="Developer experience"
        title="Half the integration code."
        description="Real migration from Stripe usage billing to Gantry. Same behavior, fewer SDK calls, types end-to-end."
      />

      <div className="mt-12 overflow-hidden rounded-xl border border-border bg-[oklch(0.155_0.005_264)]">
        <FilenameBar />
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <DiffColumn lines={before} side="left" />
          <DiffColumn lines={after} side="right" />
        </div>
      </div>
    </Section>
  );
}

function FilenameBar() {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-elevated/30 px-4 py-2.5 text-[12.5px]">
      <div className="flex items-center gap-2 font-mono text-foreground/85">
        <FileText className="size-3.5 text-muted-foreground" aria-hidden />
        <span className="truncate">app/api/usage/route.ts</span>
      </div>
      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
        <span>Stripe</span>
        <ArrowRight className="size-3" />
        <span className="text-foreground">Gantry</span>
      </div>
    </div>
  );
}

function DiffColumn({
  lines,
  side,
}: {
  lines: ReadonlyArray<DiffLine>;
  side: "left" | "right";
}) {
  return (
    <div
      className={cn(
        "min-w-0 overflow-x-auto py-3",
        side === "left" && "border-b border-border lg:border-b-0 lg:border-r",
      )}
    >
      {lines.map((line, i) => (
        <DiffRow key={i} line={line} index={i + 1} />
      ))}
    </div>
  );
}

function DiffRow({ line, index }: { line: DiffLine; index: number }) {
  const rowBg =
    line.status === "remove"
      ? "bg-rose-500/[0.10]"
      : line.status === "add"
        ? "bg-emerald-500/[0.10]"
        : "";

  const barColor =
    line.status === "remove"
      ? "bg-rose-500"
      : line.status === "add"
        ? "bg-emerald-500"
        : "";

  const numColor =
    line.status === "remove"
      ? "text-rose-300/80"
      : line.status === "add"
        ? "text-emerald-300/80"
        : "text-muted-foreground/45";

  return (
    <div
      className={cn(
        "relative flex items-center font-mono text-[12.5px]",
        "min-h-[1.55rem]",
        rowBg,
      )}
    >
      {barColor ? (
        <span
          aria-hidden
          className={cn("absolute left-0 top-0 h-full w-[2px]", barColor)}
        />
      ) : null}
      <span
        className={cn(
          "inline-block w-12 shrink-0 select-none pr-3 text-right tabular-nums",
          numColor,
        )}
      >
        {String(index).padStart(2, "0")}
      </span>
      <span className="whitespace-pre pr-4 text-foreground/90">
        {line.tokens.length === 0
          ? "\u00A0"
          : line.tokens.map((tk, j) => (
              <span key={j} className={tk.className}>
                {tk.text}
              </span>
            ))}
      </span>
    </div>
  );
}
