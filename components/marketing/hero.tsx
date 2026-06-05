import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { HeroDashboard } from "./hero-dashboard";

export function Hero() {
  return (
    <section className="relative isolate">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 pb-20 pt-28 text-center sm:gap-7 sm:pb-28 sm:pt-36 lg:pt-44">
          <h1 className="font-heading max-w-5xl text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.025em] text-foreground sm:text-[5.25rem] lg:text-[6rem]">
            The payments platform built for software.
          </h1>
          <p className="max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
            Subscriptions, usage billing, seats, and a global checkout under one
            merchant of record. Ship product, not tax forms.
          </p>
          <div className="mt-2 flex flex-col items-center gap-2.5 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90"
            >
              <a href={siteConfig.links.appSignup}>
                Get started
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact?intent=demo">Book a demo</Link>
            </Button>
          </div>
        </div>

        <div className="relative pb-16 sm:pb-24">
          <HeroDashboard className="mask-fade-b" />
        </div>
      </div>
    </section>
  );
}
