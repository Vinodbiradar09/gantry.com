"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/marketing/container";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {

    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center">
      <Container width="default">
        <div className="flex flex-col items-center gap-6 py-24 text-center sm:gap-7 sm:py-32">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground/70">
            Error · 500
          </p>
          <h1 className="font-heading max-w-3xl text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.025em] text-foreground sm:text-6xl">
            Something went sideways.
          </h1>
          <p className="max-w-lg text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
            We hit an unexpected error rendering this page. The team has been
            notified — try the page again, or head back to the homepage.
          </p>

          {error.digest ? (
            <p className="font-mono text-[11px] text-muted-foreground/60">
              Reference: <span className="text-foreground/80">{error.digest}</span>
            </p>
          ) : null}

          <div className="mt-2 flex flex-col items-center gap-2.5 sm:flex-row">
            <Button
              type="button"
              size="lg"
              onClick={reset}
              className="bg-foreground text-background hover:bg-foreground/90"
            >
              <RefreshCw />
              Try again
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">
                <ArrowLeft />
                Back to home
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
