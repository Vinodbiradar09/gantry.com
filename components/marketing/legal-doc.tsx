import * as React from "react";

import { Container } from "./container";
import { cn } from "@/lib/utils";

type LegalSection = {
  readonly heading: string;
  readonly body: ReadonlyArray<string>;
};

export function LegalDoc({
  title,
  effective,
  intro,
  sections,
}: {
  title: string;
  effective: string;
  intro: string;
  sections: ReadonlyArray<LegalSection>;
}) {
  return (
    <article className="border-b border-border/60 py-16 sm:py-24">
      <Container width="wide">
        <header className="flex flex-col gap-3 border-b border-border pb-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Legal
          </p>
          <h1 className="font-heading text-balance text-4xl font-semibold leading-tight tracking-[-0.02em] text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="text-[13px] text-muted-foreground">
            Effective {effective}
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[16rem_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              On this page
            </p>
            <ol className="flex flex-col gap-1 text-[13.5px] text-muted-foreground">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a
                    href={`#section-${i + 1}`}
                    className="block rounded-md px-2 py-1.5 transition-colors hover:bg-muted/40 hover:text-foreground"
                  >
                    <span className="mr-2 font-mono text-[10.5px] text-muted-foreground/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="flex max-w-3xl flex-col gap-10">
            <p className="text-pretty text-[15px] leading-relaxed text-foreground/85">
              {intro}
            </p>
            {sections.map((s, i) => (
              <section
                key={s.heading}
                id={`section-${i + 1}`}
                className={cn("flex scroll-mt-28 flex-col gap-3")}
              >
                <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                  <span className="mr-3 font-mono text-[12px] text-muted-foreground/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.heading}
                </h2>
                {s.body.map((p, k) => (
                  <p
                    key={k}
                    className="text-pretty text-[14.5px] leading-relaxed text-muted-foreground"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </Container>
    </article>
  );
}
