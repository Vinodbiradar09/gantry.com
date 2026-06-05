import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/marketing/container";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you're looking for doesn't exist or has been moved.",
  robots: { index: false, follow: true },
};

const popular: ReadonlyArray<{
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}> = [
  { label: "Documentation", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Customers", href: "/customers" },
  { label: "Blog", href: "/blog" },
  { label: "Changelog", href: "/changelog" },
  { label: "Status", href: "https://status.gantry.com", external: true },
];

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 items-center">
        <Container width="default">
          <div className="flex flex-col items-center gap-6 py-24 text-center sm:gap-7 sm:py-32">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground/70">
              Error · 404
            </p>
            <h1 className="font-heading max-w-3xl text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-7xl">
              We couldn&apos;t find that page.
            </h1>
            <p className="max-w-lg text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
              The link you followed may be broken, or the page may have moved.
              Try one of the popular destinations below — or head back to the
              homepage.
            </p>
            <div className="mt-2 flex flex-col items-center gap-2.5 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90"
              >
                <Link href="/">
                  <ArrowLeft /> Back to home
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/docs">Read the docs</Link>
              </Button>
            </div>

            <div className="mt-10 flex w-full max-w-md flex-col items-center gap-4 border-t border-border/60 pt-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground/70">
                Or jump to
              </p>
              <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-muted-foreground">
                {popular.map((item) =>
                  item.external ? (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </a>
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
