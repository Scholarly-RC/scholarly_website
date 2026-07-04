import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type Tone = "paper" | "raised" | "forest";

export function Section({
  children,
  className,
  tone = "paper",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "border-t border-line py-16 md:py-24",
        tone === "forest" && "bg-gradient-to-br from-forest to-forest-deep text-on-forest",
        tone === "raised" && "bg-paper-raised-2",
        tone === "paper" && "bg-paper",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "forest";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-xs uppercase tracking-[0.14em]",
        tone === "forest" ? "text-brass-bright" : "text-brass",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  tone = "default",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: "default" | "forest";
}) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
      <div>
        {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
        <h2
          className={cn(
            "mt-2 font-display text-3xl font-medium md:text-4xl",
            tone === "forest" ? "text-on-forest" : "text-ink",
          )}
          style={{ textWrap: "balance" }}
        >
          {title}
        </h2>
      </div>
      {lede ? (
        <p
          className={cn(
            "max-w-md pb-1 text-[15.5px]",
            tone === "forest" ? "text-on-forest-soft" : "text-ink-soft",
          )}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
