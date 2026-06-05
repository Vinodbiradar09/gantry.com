import * as React from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = React.ComponentProps<"div"> & {
  icon?: React.ReactNode;
};

export function Eyebrow({
  className,
  children,
  icon,
  ...props
}: EyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground",
        className,
      )}
      {...props}
    >
      {icon ? (
        <span className="grid size-5 place-items-center rounded-sm border border-border bg-surface-elevated text-foreground/80 [&_svg]:size-3">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </div>
  );
}
