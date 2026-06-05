import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { Container } from "./container";

export function FinalCta() {
  return (
    <section className="relative border-t border-border/60 py-28 sm:py-36">
      <Container width="default">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-heading max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-6xl">
            Charge your first customer today.
          </h2>
          <p className="max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
            Sign up free. Most teams take their first live payment in under an
            hour.
          </p>
          <div className="mt-2 flex flex-col items-center gap-2.5 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90"
            >
              <a href={siteConfig.links.appSignup}>
                Get started <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact?intent=demo">Talk to us</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
