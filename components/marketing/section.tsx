import * as React from "react";

import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionProps = React.ComponentProps<"section"> & {
  
  spacing?: "default" | "loose" | "tight" | "none";
  
  width?: "default" | "wide" | "narrow" | "prose";
  
  bordered?: boolean;
};

const spacingMap: Record<NonNullable<SectionProps["spacing"]>, string> = {
  default: "py-20 sm:py-24 lg:py-28",
  loose: "py-24 sm:py-32 lg:py-40",
  tight: "py-12 sm:py-16",
  none: "",
};

export function Section({
  className,
  spacing = "default",
  width = "default",
  bordered = false,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative",
        spacingMap[spacing],
        bordered && "border-t border-border",
        className,
      )}
      {...props}
    >
      <Container width={width}>{children}</Container>
    </section>
  );
}
