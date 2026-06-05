import Link from "next/link";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { Logo } from "./logo";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-border/70 bg-background">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:h-16 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded-md"
            aria-label={`${siteConfig.name} — Home`}
          >
            <Logo />
          </Link>

          <div className="hidden flex-1 justify-center lg:flex">
            <MainNav />
          </div>

          <div className="ml-auto flex items-center gap-1.5">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <a href={siteConfig.links.appLogin}>Log in</a>
            </Button>
            <Button
              asChild
              size="sm"
              className="bg-foreground text-background hover:bg-foreground/90"
            >
              <a href={siteConfig.links.appSignup}>Get started</a>
            </Button>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
