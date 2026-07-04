import type { ReactNode } from "react";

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
    <main
      style={{
        maxWidth: 1120,
        margin: "0 auto",
        padding: "48px 24px 64px",
      }}
    >
      <section style={{ display: "grid", gap: 16, marginBottom: 40 }}>
        <p style={{ margin: 0, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: 12 }}>
          Scholarly Impact Consulting Co.
        </p>
        <h1 style={{ margin: 0, fontSize: "clamp(2.5rem, 6vw, 4.75rem)", lineHeight: 1 }}>
          {title}
        </h1>
        <p style={{ margin: 0, fontSize: 18, maxWidth: 760 }}>{description}</p>
      </section>
      {children}
    </main>
  );
}
