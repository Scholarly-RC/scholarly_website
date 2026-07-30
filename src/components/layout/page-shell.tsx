import type { ReactNode } from "react";

import { ContactSection } from "@/components/contact/contact-section";
import { Container } from "@/components/ui/container";

export function PageShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <main>
      <section className="py-16 md:py-20">
        <Container>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brass">
            Scholarly Impact Consulting Co.
          </p>
          <h1
            className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.05] md:text-6xl"
            style={{ textWrap: "balance" }}
          >
            {title}
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg text-ink-soft">{description}</p>
        </Container>
      </section>
      {children}
      <ContactSection />
    </main>
  );
}
