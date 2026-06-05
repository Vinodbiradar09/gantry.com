import * as React from "react";

import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentProps<"div"> & {
  
  width?: "default" | "wide" | "narrow" | "prose";
  as?: React.ElementType;
};

const widthMap: Record<NonNullable<ContainerProps["width"]>, string> = {
  default: "max-w-6xl",
  wide: "max-w-7xl",
  narrow: "max-w-4xl",
  prose: "max-w-2xl",
};

export function Container({
  className,
  width = "default",
  as: Tag = "div",
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8",
        widthMap[width],
        className,
      )}
      {...props}
    />
  );
}
