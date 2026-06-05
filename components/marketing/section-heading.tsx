import * as React from "react";

import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";

type SectionHeadingProps = {
  eyebrow?: React.ReactNode;
  eyebrowIcon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  
  trailing?: React.ReactNode;
};

export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  align = "left",
  className,
  trailing,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? <Eyebrow icon={eyebrowIcon}>{eyebrow}</Eyebrow> : null}
      <div
        className={cn(
          "flex w-full flex-wrap items-end gap-4",
          align === "center" && "justify-center",
        )}
      >
        <h2
          className={cn(
            "font-heading text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground",
            "sm:text-4xl lg:text-5xl",
            align === "center" && "max-w-3xl",
          )}
        >
          {title}
        </h2>
        {trailing ? <div className="ml-auto">{trailing}</div> : null}
      </div>
      {description ? (
        <p
          className={cn(
            "text-pretty text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]",
            align === "center" ? "max-w-2xl" : "max-w-2xl",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
