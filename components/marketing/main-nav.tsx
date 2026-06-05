"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { primaryNav, type NavGroup, type NavLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MainNav() {
  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList>
        {primaryNav.map((group) =>
          group.columns ? (
            <DropdownGroup key={group.label} group={group} />
          ) : (
            <NavigationMenuItem key={group.label}>
              <NavigationMenuLink asChild>
                <Link
                  href={group.href ?? "#"}
                  className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-foreground/75 transition-colors hover:bg-muted/60 hover:text-foreground"
                >
                  {group.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ),
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function DropdownGroup({ group }: { group: NavGroup }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger>{group.label}</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid w-[640px] grid-cols-2 gap-1 bg-popover p-3">
          {group.columns?.map((col) => (
            <div key={col.heading} className="flex flex-col gap-0.5">
              <p className="px-3 pb-1.5 pt-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted-foreground/80">
                {col.heading}
              </p>
              {col.items.map((item) => (
                <DropdownItem key={item.href} item={item} />
              ))}
            </div>
          ))}
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

function DropdownItem({ item }: { item: NavLink }) {
  const className = cn(
    "group/link flex flex-col gap-1 rounded-md px-3 py-2.5 text-sm leading-none outline-none transition-colors",
    "hover:bg-muted/70 focus:bg-muted/70",
  );
  const inner = (
    <>
      <span className="flex items-center gap-1.5 font-medium text-foreground">
        {item.label}
        {item.external ? (
          <ArrowUpRight
            className="size-3 text-muted-foreground transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            aria-hidden
          />
        ) : null}
      </span>
      {item.description ? (
        <span className="line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground">
          {item.description}
        </span>
      ) : null}
    </>
  );

  if (item.external) {
    return (
      <NavigationMenuLink asChild>
        <a
          href={item.href}
          className={className}
          target="_blank"
          rel="noopener noreferrer"
        >
          {inner}
        </a>
      </NavigationMenuLink>
    );
  }
  return (
    <NavigationMenuLink asChild>
      <Link href={item.href} className={className}>
        {inner}
      </Link>
    </NavigationMenuLink>
  );
}
