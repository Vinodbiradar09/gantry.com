"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { primaryNav, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="Open menu"
        className="lg:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="size-4" />
      </Button>

      {open ? (
        <div
          role="dialog"
          aria-modal
          className={cn(
            "fixed inset-0 z-[60] lg:hidden",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0",
          )}
          data-state="open"
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          />
          <div className="relative ml-auto flex h-full w-full max-w-sm flex-col gap-6 border-l border-border bg-background p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <Logo />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X className="size-4" />
              </Button>
            </div>

            <nav className="flex flex-col gap-1 overflow-y-auto pr-1">
              {primaryNav.map((group) => (
                <div key={group.label} className="flex flex-col">
                  {group.href ? (
                    <Link
                      href={group.href}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted/60"
                    >
                      {group.label}
                    </Link>
                  ) : (
                    <p className="px-3 pb-1 pt-3 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      {group.label}
                    </p>
                  )}
                  {group.columns?.map((col) => (
                    <div key={col.heading} className="flex flex-col">
                      <p className="px-3 pb-0.5 pt-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted-foreground/70">
                        {col.heading}
                      </p>
                      {col.items.map((item) =>
                        item.external ? (
                          <a
                            key={item.href}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-foreground/90 hover:bg-muted/60"
                          >
                            {item.label}
                            <ArrowUpRight className="size-3 text-muted-foreground" />
                          </a>
                        ) : (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="rounded-md px-3 py-2 text-sm text-foreground/90 hover:bg-muted/60"
                          >
                            {item.label}
                          </Link>
                        ),
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
              <Button asChild variant="outline" size="lg">
                <a href={siteConfig.links.appLogin}>Log in</a>
              </Button>
              <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90">
                <a href={siteConfig.links.appSignup}>Get started</a>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
