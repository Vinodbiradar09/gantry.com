import type { Metadata } from "next";
import { Download } from "lucide-react";

import { Logo } from "@/components/marketing/logo";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Brand",
  description:
    "Gantry brand assets, voice, color and typography guidance.",
};

const swatches = [
  { name: "Foreground", value: "oklch(0.97 0.003 250)", hex: "#F4F4F4" },
  { name: "Background", value: "oklch(0.145 0.005 264)", hex: "#0E0E10" },
  { name: "Surface", value: "oklch(0.165 0.005 264)", hex: "#16161A" },
  { name: "Muted", value: "oklch(0.21 0.005 264)", hex: "#1E1E22" },
];

const downloads = [
  { label: "Logo · SVG", href: "/brand/gantry-logo.svg" },
  { label: "Wordmark · SVG", href: "/brand/gantry-wordmark.svg" },
  { label: "Brand guidelines · PDF", href: "/brand/gantry-brand.pdf" },
];

export default function BrandPage() {
  return (
    <>
      <PageHero
        eyebrow="Brand"
        title="Use the mark with confidence."
        description="The Gantry mark, wordmark, palette, and voice guidance — for partners, press, customers and integrators. If you're unsure, brand@gantry.com is a real inbox."
      />

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[260px_1fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Logo
            </p>
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              The Gantry mark.
            </h2>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              Always render the mark in a single solid colour. Don&apos;t
              recolour the cutout, don&apos;t outline the disc, don&apos;t
              add effects. Minimum size on screen is 16px.
            </p>
          </div>
          <div className="flex items-center justify-center rounded-xl border border-border bg-surface p-12">
            <Logo size={64} />
          </div>
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Palette
            </p>
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              Monochrome, on purpose.
            </h2>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              The brand operates in foreground / background only. We don&apos;t
              use accent hues — colour is reserved for in-product status
              (success, warning, destructive).
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {swatches.map((s) => (
              <div
                key={s.name}
                className="flex flex-col gap-3 rounded-lg border border-border bg-surface-elevated/40 p-4"
              >
                <div
                  className="aspect-square w-full rounded-md border border-border"
                  style={{ background: s.value }}
                />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[13px] font-medium text-foreground">
                    {s.name}
                  </span>
                  <span className="font-mono text-[10.5px] text-muted-foreground">
                    {s.hex}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Typography
            </p>
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
              Source Sans 3 + Geist Mono.
            </h2>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              Source Sans 3 for everything human-readable. Geist Mono for code,
              metadata and tabular numbers. Headlines tighten to{" "}
              <span className="font-mono">tracking-[-0.025em]</span>; body
              copy stays at its default tracking.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-heading text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                Payments that disappear.
              </p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
                Source Sans 3 · 700 · -0.025em
              </p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-mono text-[14px] text-foreground">
                hell.events.ingest({"{ meter, customer, value }"})
              </p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
                Geist Mono · 400
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section spacing="default" className="border-t border-border/60">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground/70">
          Downloads
        </p>
        <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
          Grab the assets.
        </h2>
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {downloads.map((d) => (
            <li key={d.href}>
              <a
                href={d.href}
                className="group flex items-center justify-between gap-4 px-4 py-5 transition-colors hover:bg-surface-elevated/30 sm:px-6"
              >
                <span className="text-[15px] font-medium text-foreground">
                  {d.label}
                </span>
                <Download className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
