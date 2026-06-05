import * as React from "react";

import { cn } from "@/lib/utils";
import { Container } from "./container";

type PageHeroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
  size?: "default" | "compact";
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  className,
  align = "left",
  size = "default",
}: PageHeroProps) {
  return (
    <section className={cn("border-b border-border/60", className)}>
      <Container>
        <div
          className={cn(
            "flex flex-col gap-5",
            size === "compact" ? "py-16 sm:py-20" : "py-20 sm:py-28",
            align === "center" && "items-center text-center",
          )}
        >
          {eyebrow ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground/70">
              {eyebrow}
            </p>
          ) : null}
          <h1
            className={cn(
              "font-heading max-w-3xl text-balance font-semibold leading-[0.98] tracking-[-0.025em] text-foreground",
              size === "compact"
                ? "text-4xl sm:text-5xl"
                : "text-5xl sm:text-6xl",
              align === "center" && "max-w-4xl",
            )}
          >
            {title}
          </h1>
          {description ? (
            <p className="max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
              {description}
            </p>
          ) : null}
          {children}
        </div>
      </Container>
    </section>
  );
}
