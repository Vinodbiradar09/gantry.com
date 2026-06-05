import { Section } from "./section";

const stats = [
  { value: "$2.4B", label: "Processed last year" },
  { value: "60+", label: "Tax jurisdictions" },
  { value: "78ms", label: "p95 checkout" },
  { value: "99.99%", label: "Trailing 90-day uptime" },
];

export function Stats() {
  return (
    <Section spacing="default" className="border-t border-border/60">
      <div className="grid grid-cols-2 divide-y divide-border md:grid-cols-4 md:divide-x md:divide-y-0">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col gap-2 px-4 py-6 md:px-8 ${i < 2 ? "border-b md:border-b-0" : ""}`}
          >
            <span className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {s.value}
            </span>
            <span className="text-[12.5px] uppercase tracking-[0.18em] text-muted-foreground">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
