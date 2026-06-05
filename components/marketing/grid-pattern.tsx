import * as React from "react";

import { cn } from "@/lib/utils";

export function GridPattern({
  className,
  variant = "grid",
}: {
  className?: string;
  variant?: "grid" | "dots";
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10",
        variant === "grid" ? "bg-grid" : "bg-dots",
        "mask-radial-fade",
        className,
      )}
    />
  );
}

export function BrandGlow({
  className,
  position = "top",
}: {
  className?: string;
  position?: "top" | "center" | "bottom";
}) {
  const placement = {
    top: "top-[-30%] left-1/2 -translate-x-1/2",
    center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    bottom: "bottom-[-30%] left-1/2 -translate-x-1/2",
  }[position];

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute -z-10 h-[640px] w-[1100px] rounded-full",
        "bg-[radial-gradient(closest-side,oklch(1_0_0_/_0.06),transparent_75%)]",
        "blur-2xl",
        placement,
        className,
      )}
    />
  );
}
