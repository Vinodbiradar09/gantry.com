import { Section } from "./section";

export function FeatureTrio() {
  const items = [
    {
      fig: "FIG 0.1",
      title: "Built for builders.",
      description:
        "Strict types. Idempotent endpoints. Webhooks you can trust at 3am. Gantry is shaped by the engineering practices of the teams that use it.",
      svg: <FoundationArt />,
    },
    {
      fig: "FIG 0.2",
      title: "Designed for AI products.",
      description:
        "Token meters, GPU minutes, agent runs, model overages. Bill any unit and let your customers see exactly what they used.",
      svg: <ComposableArt />,
    },
    {
      fig: "FIG 0.3",
      title: "Engineered for speed.",
      description:
        "p95 below 80ms checkout. Live multi-region failover. We obsess over the boring numbers so your funnel never has to.",
      svg: <MomentumArt />,
    },
  ];

  return (
    <Section spacing="loose" className="border-t border-border/60">
      <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.fig} className="flex flex-col gap-8">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/80">
              {item.fig}
            </p>
            <div className="flex h-56 w-full items-center justify-center">
              <div className="text-foreground/85">{item.svg}</div>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-heading text-lg font-semibold tracking-[-0.01em] text-foreground">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

const stroke = {
  fill: "none" as const,
  stroke: "currentColor" as const,
  strokeWidth: 1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

function FoundationArt() {
  return (
    <svg viewBox="0 0 200 200" width="180" height="180" {...stroke}>
      <circle cx="100" cy="100" r="80" />
      <circle cx="100" cy="100" r="40" opacity="0.7" />
    </svg>
  );
}

function ComposableArt() {
  const bars = [
    { x: 26, h: 56, opacity: 0.6 },
    { x: 56, h: 78, opacity: 0.7 },
    { x: 86, h: 46, opacity: 0.55 },
    { x: 116, h: 96, opacity: 0.85 },
    { x: 146, h: 64, opacity: 0.7 },
    { x: 176, h: 110, opacity: 1 },
  ];
  const baseY = 160;
  const barW = 14;
  return (
    <svg viewBox="0 0 220 200" width="200" height="180" {...stroke}>
      {bars.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={baseY - b.h}
          width={barW}
          height={b.h}
          opacity={b.opacity}
        />
      ))}
      <line x1="16" y1={baseY} x2="204" y2={baseY} />
    </svg>
  );
}

function MomentumArt() {
  return (
    <svg viewBox="0 0 220 200" width="200" height="180" {...stroke}>
      <path d="M 28 160 C 80 160 100 110 130 80 C 150 60 170 50 188 46" />
      <path d="M 168 36 L 192 44 L 184 68" />
    </svg>
  );
}
