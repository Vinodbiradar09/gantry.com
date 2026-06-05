import * as React from "react";

import { cn } from "@/lib/utils";

export function Logo({
  className,
  showWordmark = true,
  size = 22,
}: {
  className?: string;
  showWordmark?: boolean;
  
  size?: number;
}) {
  return (
    <span
      className={cn(
        "inline-flex select-none items-center gap-2 text-foreground",
        className,
      )}
      aria-label="Gantry"
    >
      <Mark size={size} />
      {showWordmark && (
        <span
          className="font-heading font-semibold tracking-[-0.015em] text-foreground"
          style={{ fontSize: size, lineHeight: 1 }}
        >
          Gantry
        </span>
      )}
    </span>
  );
}

function Mark({ size }: { size: number }) {
  const dim = Math.round(size * 1.05);
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width={dim}
      height={dim}
      fill="currentColor"
    >
      <circle cx="12" cy="12" r="9" />
      <rect
        x="6.5"
        y="6.5"
        width="5"
        height="5"
        rx="1.2"
        style={{ fill: "var(--background)" }}
      />
    </svg>
  );
}
