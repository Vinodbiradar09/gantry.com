import { Section } from "./section";

const logos = [
  "Lumen",
  "Northpine",
  "Stripeful",
  "Evergreen",
  "Mothership",
  "Halcyon",
  "Quartz",
  "Beacon",
];

export function LogoCloud() {
  return (
    <Section spacing="tight" className="border-y border-border/70">
      <div className="flex flex-col items-center gap-10 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Trusted by software teams shipping in 60+ countries
        </p>
        <ul className="flex w-full flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:gap-x-14">
          {logos.map((name) => (
            <li
              key={name}
              className="font-heading whitespace-nowrap text-xl font-semibold tracking-tight text-foreground/40 transition-colors hover:text-foreground/85 sm:text-2xl"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
