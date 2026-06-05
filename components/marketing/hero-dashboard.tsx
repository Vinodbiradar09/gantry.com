import * as React from "react";
import {
  AlertCircle,
  Bell,
  ChevronDown,
  CircleDollarSign,
  CreditCard,
  Filter,
  Globe2,
  Inbox,
  LayoutDashboard,
  Pencil,
  Receipt,
  Repeat2,
  Search,
  Settings2,
  ShieldCheck,
  Users,
  Webhook,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function HeroDashboard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-2xl shadow-black/40 ring-1 ring-white/5",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_60%_at_50%_-10%,oklch(1_0_0_/_0.04),transparent_55%)]"
      />

      <div className="grid grid-cols-[210px_1fr] sm:grid-cols-[230px_1fr]">
        <Sidebar />
        <Main />
      </div>

      <LiveEventOverlay />
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="hidden flex-col border-r border-border bg-sidebar p-3 sm:flex">
      <WorkspaceHeader />
      <SearchRow />

      <nav className="mt-2 flex flex-col gap-0.5">
        <NavItem icon={Inbox} label="Inbox" badge="2" />
        <NavItem icon={LayoutDashboard} label="Overview" active />
        <NavItem icon={CircleDollarSign} label="Payments" />
        <NavItem icon={Repeat2} label="Subscriptions" badge="1.2k" />
        <NavItem icon={Users} label="Customers" badge="10.4k" />
        <NavItem icon={Receipt} label="Invoices" />
        <NavItem icon={CreditCard} label="Payouts" />
        <NavItem icon={AlertCircle} label="Disputes" badge="3" warn />
        <NavItem icon={Webhook} label="Webhooks" />
      </nav>

      <SidebarSection title="Reports">
        <SubItem label="Tax reports" />
        <SubItem label="MRR breakdown" />
        <SubItem label="Cohort analysis" />
        <SubItem label="Audit log" />
      </SidebarSection>

      <SidebarSection title="Saved views">
        <SubItem label="Active subscriptions" />
        <SubItem label="Failed renewals" />
        <SubItem label="Top customers" />
      </SidebarSection>

      <div className="mt-auto flex items-center gap-2 border-t border-border pt-3">
        <span className="grid size-6 place-items-center rounded-full bg-surface-elevated text-[10px] font-semibold text-foreground ring-1 ring-border">
          J
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-[11.5px] font-medium text-foreground">
            Jin Park
          </span>
          <span className="truncate text-[10px] text-muted-foreground">
            jin@mothership.ai
          </span>
        </div>
        <Settings2 className="size-3.5 text-muted-foreground" />
      </div>
    </aside>
  );
}

function WorkspaceHeader() {
  return (
    <div className="flex items-center gap-2 rounded-md px-2 py-1.5 transition-colors hover:bg-muted/40">
      <span className="grid size-6 place-items-center rounded-sm bg-foreground text-[10px] font-semibold text-background">
        M
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[12px] font-medium text-foreground">
          Mothership
        </span>
        <span className="inline-flex items-center gap-1 truncate text-[10px] text-muted-foreground">
          <span className="size-1 rounded-full bg-emerald-400" />
          Live mode
        </span>
      </div>
      <ChevronDown className="size-3 text-muted-foreground" />
    </div>
  );
}

function SearchRow() {
  return (
    <div className="mt-2 flex items-center gap-1.5">
      <div className="flex flex-1 items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-2 py-1.5 text-[11px] text-muted-foreground">
        <Search className="size-3" />
        <span className="flex-1 truncate">Search</span>
        <kbd className="rounded bg-muted px-1 text-[9.5px] text-muted-foreground/80">
          ⌘K
        </kbd>
      </div>
      <button
        type="button"
        className="grid size-7 shrink-0 place-items-center rounded-md border border-border bg-surface-elevated text-muted-foreground transition-colors hover:text-foreground"
        aria-label="New"
      >
        <Pencil className="size-3" />
      </button>
    </div>
  );
}

function NavItem({
  icon: Icon,
  label,
  active,
  badge,
  warn,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
  badge?: string;
  warn?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-md px-2 py-1.5 text-[12px]",
        active ? "bg-muted text-foreground" : "text-muted-foreground",
      )}
    >
      <Icon className="size-3.5 shrink-0" />
      <span className="flex-1 truncate">{label}</span>
      {badge ? (
        <span
          className={cn(
            "rounded px-1.5 py-px font-mono text-[9.5px]",
            warn
              ? "bg-rose-500/15 text-rose-300/85"
              : "bg-muted text-muted-foreground",
          )}
        >
          {badge}
        </span>
      ) : null}
    </div>
  );
}

function SidebarSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-3 flex flex-col gap-0.5">
      <p className="flex items-center gap-1 px-2 pb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground/70">
        <ChevronDown className="size-2.5" />
        {title}
      </p>
      {children}
    </div>
  );
}

function SubItem({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[11.5px] text-muted-foreground">
      <span className="size-1 rounded-full bg-muted-foreground/40" />
      <span className="truncate">{label}</span>
    </div>
  );
}

function Main() {
  return (
    <div className="flex min-w-0 flex-col">
      <Topbar />
      <div className="flex flex-col gap-4 p-3 sm:p-5">
        <KpiRow />
        <Chart />
        <RecentTable />
      </div>
    </div>
  );
}

function Topbar() {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2.5 sm:px-5">
      <div className="flex items-center gap-2">
        <span className="text-[12px] font-medium text-foreground">
          Overview
        </span>
        <span className="hidden text-muted-foreground/60 sm:inline">/</span>
        <span className="hidden text-[11.5px] text-muted-foreground sm:inline">
          Today · Mar 14
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="hidden items-center gap-1 rounded-md border border-border bg-surface-elevated px-2 py-1 text-[10.5px] text-muted-foreground md:inline-flex">
          <Filter className="size-2.5" />
          Last 30 days
          <ChevronDown className="size-2.5" />
        </span>
        <Badge variant="outline" size="sm">
          <Globe2 className="size-2.5" />
          22 currencies
        </Badge>
        <Badge variant="outline" size="sm">
          <ShieldCheck className="size-2.5" />
          MoR
        </Badge>
        <Badge variant="live" size="sm" className="gap-1">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          Live
        </Badge>
        <button
          type="button"
          aria-label="Notifications"
          className="relative grid size-6 place-items-center rounded-md text-muted-foreground hover:text-foreground"
        >
          <Bell className="size-3.5" />
          <span className="absolute right-0.5 top-0.5 size-1 rounded-full bg-rose-400" />
        </button>
        <span className="grid size-6 place-items-center rounded-full bg-surface-elevated text-[10px] font-semibold text-foreground ring-1 ring-border">
          J
        </span>
      </div>
    </div>
  );
}

type Kpi = {
  readonly label: string;
  readonly value: string;
  readonly delta: string;
  readonly positive: boolean;
  readonly seed: ReadonlyArray<number>;
};

const kpis: ReadonlyArray<Kpi> = [
  {
    label: "Net revenue",
    value: "$148,209",
    delta: "+12.4%",
    positive: true,
    seed: [0.4, 0.45, 0.5, 0.48, 0.6, 0.65, 0.62, 0.7, 0.78, 0.85, 0.88, 0.95],
  },
  {
    label: "New customers",
    value: "1,432",
    delta: "+8.1%",
    positive: true,
    seed: [0.3, 0.4, 0.42, 0.5, 0.55, 0.58, 0.62, 0.7, 0.74, 0.78, 0.82, 0.86],
  },
  {
    label: "Active subs",
    value: "9,210",
    delta: "+3.7%",
    positive: true,
    seed: [0.7, 0.72, 0.74, 0.76, 0.78, 0.8, 0.82, 0.84, 0.85, 0.87, 0.88, 0.9],
  },
  {
    label: "Churn (30d)",
    value: "1.9%",
    delta: "−0.4%",
    positive: true,
    seed: [0.85, 0.8, 0.78, 0.72, 0.7, 0.68, 0.65, 0.6, 0.55, 0.5, 0.48, 0.45],
  },
];

function KpiRow() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {kpis.map((k) => (
        <div
          key={k.label}
          className="flex flex-col gap-1 rounded-lg border border-border bg-surface-elevated/70 p-3"
        >
          <p className="text-[11px] text-muted-foreground">{k.label}</p>
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-heading text-lg font-semibold tracking-tight text-foreground">
              {k.value}
            </p>
            <Sparkline seed={k.seed} positive={k.positive} />
          </div>
          <p className="text-[11px]">
            <span
              className={cn(
                k.positive ? "text-emerald-400/90" : "text-rose-400/90",
              )}
            >
              {k.delta}
            </span>{" "}
            <span className="text-muted-foreground/85">vs last 30d</span>
          </p>
        </div>
      ))}
    </div>
  );
}

function Sparkline({
  seed,
  positive,
}: {
  seed: ReadonlyArray<number>;
  positive: boolean;
}) {
  const W = 60;
  const H = 20;
  const min = Math.min(...seed);
  const max = Math.max(...seed);
  const range = max - min || 1;
  const stepX = W / (seed.length - 1);
  const path = seed
    .map((v, i) => {
      const x = i * stepX;
      const y = H - ((v - min) / range) * (H - 2) - 1;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      className={cn(
        positive ? "text-emerald-400/70" : "text-rose-400/70",
        "shrink-0",
      )}
      aria-hidden
    >
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Chart() {
  const points = React.useMemo(() => generateRevenueCurve(), []);
  const path = pointsToSmoothPath(points, 600, 180);
  const area = `${path} L 600 180 L 0 180 Z`;

  const tooltipIndex = Math.floor(points.length * 0.75);
  const t = points[tooltipIndex] ?? points[0]!;

  return (
    <div className="rounded-lg border border-border bg-surface-elevated/70 p-3">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Net revenue
          </p>
          <p className="font-heading text-xl font-semibold tracking-tight text-foreground">
            $981,311
            <span className="ml-2 text-xs font-normal text-emerald-400/90">
              ↑ 24.6%
            </span>
          </p>
        </div>
        <div className="hidden gap-1 rounded-md border border-border bg-muted/40 p-0.5 text-[10.5px] text-muted-foreground sm:flex">
          {(["7d", "30d", "QTD", "YTD"] as const).map((p, i) => (
            <span
              key={p}
              className={cn(
                "rounded px-2 py-1",
                i === 1 && "bg-surface-elevated text-foreground",
              )}
            >
              {p}
            </span>
          ))}
        </div>
      </div>
      <div className="relative h-[180px] w-full">
        <svg
          viewBox="0 0 600 180"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(1 0 0)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="oklch(1 0 0)" stopOpacity="0" />
            </linearGradient>
            <pattern
              id="hero-grid"
              width="60"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 36"
                fill="none"
                stroke="oklch(1 0 0 / 5%)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="600" height="180" fill="url(#hero-grid)" />
          <path d={area} fill="url(#hero-area)" />
          <path
            d={path}
            fill="none"
            stroke="oklch(0.97 0.003 250)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          <line
            x1={t.x}
            y1="0"
            x2={t.x}
            y2="180"
            stroke="oklch(1 0 0 / 18%)"
            strokeDasharray="2 3"
          />
          <circle
            cx={t.x}
            cy={t.y}
            r="3.5"
            fill="oklch(0.97 0.003 250)"
            stroke="var(--background)"
            strokeWidth="2"
          />
        </svg>
        
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-md border border-border bg-surface-elevated/95 px-2.5 py-1.5 text-[11px] shadow-lg shadow-black/30 backdrop-blur"
          style={{
            left: `${(t.x / 600) * 100}%`,
            top: `${(t.y / 180) * 100 - 6}%`,
          }}
        >
          <p className="font-mono text-muted-foreground">Mar 8</p>
          <p className="font-mono font-medium text-foreground">$42,180.40</p>
        </div>
      </div>
    </div>
  );
}

type Payment = {
  readonly customer: string;
  readonly plan: string;
  readonly amount: string;
  readonly status: "Paid" | "Metered" | "Trial";
  readonly time: string;
};

const recent: ReadonlyArray<Payment> = [
  {
    customer: "stripeful.com",
    plan: "Scale · annual",
    amount: "$3,600.00",
    status: "Paid",
    time: "2m",
  },
  {
    customer: "evergreen.ai",
    plan: "Pro · monthly",
    amount: "$240.00",
    status: "Paid",
    time: "8m",
  },
  {
    customer: "lumen.studio",
    plan: "Usage · tokens",
    amount: "$1,142.84",
    status: "Metered",
    time: "14m",
  },
  {
    customer: "northpine.dev",
    plan: "Seats · 18",
    amount: "$1,260.00",
    status: "Paid",
    time: "32m",
  },
  {
    customer: "halcyon.app",
    plan: "Pro · monthly",
    amount: "$0.00",
    status: "Trial",
    time: "1h",
  },
];

function RecentTable() {
  return (
    <div className="rounded-lg border border-border bg-surface-elevated/70">
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <p className="text-[12px] font-medium text-foreground">
          Recent payments
        </p>
        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
          View all
        </span>
      </div>
      <ul className="divide-y divide-border text-[12px]">
        {recent.map((r) => (
          <li
            key={r.customer}
            className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-2 px-3 py-2 sm:grid-cols-[auto_1.4fr_1fr_auto_auto_auto]"
          >
            <span className="grid size-5 place-items-center rounded-full bg-surface text-[9px] font-semibold text-foreground/85 ring-1 ring-border">
              {r.customer.charAt(0).toUpperCase()}
            </span>
            <span className="truncate text-foreground">{r.customer}</span>
            <span className="hidden truncate text-muted-foreground sm:block">
              {r.plan}
            </span>
            <span className="text-right font-mono text-[11.5px] text-foreground">
              {r.amount}
            </span>
            <Badge
              variant={
                r.status === "Metered"
                  ? "warning"
                  : r.status === "Trial"
                    ? "outline"
                    : "success"
              }
              size="sm"
            >
              {r.status}
            </Badge>
            <span className="hidden font-mono text-[10.5px] text-muted-foreground/70 sm:inline">
              {r.time}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LiveEventOverlay() {
  return (
    <div className="pointer-events-none absolute bottom-4 right-4 hidden w-[260px] rounded-xl border border-border bg-surface/95 shadow-2xl shadow-black/40 ring-1 ring-white/5 backdrop-blur md:block">
      <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-[11px] text-foreground">
            payment.succeeded
          </span>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground/80">
          just now
        </span>
      </div>
      <div className="px-3 py-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-surface-elevated text-[11px] font-semibold text-foreground ring-1 ring-border">
            S
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] font-medium text-foreground">
              stripeful.com
            </p>
            <p className="truncate text-[10.5px] text-muted-foreground">
              Scale · annual · 12 seats
            </p>
          </div>
          <span className="font-mono text-[13px] text-foreground">$3,600</span>
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-border pt-2.5 text-[10.5px] text-muted-foreground">
          <Globe2 className="size-3" />
          VAT 19% · DE · €38.32 remitted
        </div>
      </div>
    </div>
  );
}

function generateRevenueCurve(): ReadonlyArray<{ x: number; y: number }> {
  const count = 36;
  const minY = 30;
  const maxY = 150;
  const seed = [
    0.42, 0.38, 0.46, 0.55, 0.5, 0.62, 0.6, 0.7, 0.66, 0.72, 0.68, 0.78, 0.74,
    0.82, 0.78, 0.85, 0.82, 0.88, 0.84, 0.9, 0.86, 0.93, 0.88, 0.95, 0.9, 0.97,
    0.92, 0.99, 0.94, 1.0, 0.95, 0.97, 0.92, 0.96, 0.9, 0.93,
  ];
  return Array.from({ length: count }, (_, i) => {
    const t = seed[i] ?? 0.5;
    return {
      x: (i / (count - 1)) * 600,
      y: maxY - t * (maxY - minY),
    };
  });
}

function pointsToSmoothPath(
  points: ReadonlyArray<{ x: number; y: number }>,
  _w: number,
  _h: number,
): string {
  if (points.length === 0) return "";
  let d = `M ${points[0]!.x} ${points[0]!.y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]!;
    const curr = points[i]!;
    const cpx = (prev.x + curr.x) / 2;
    d += ` Q ${cpx} ${prev.y}, ${cpx} ${(prev.y + curr.y) / 2}`;
    d += ` Q ${cpx} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  return d;
}
