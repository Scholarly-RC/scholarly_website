import { PageShell } from "@/components/layout/page-shell";
import { resourcesPage } from "@/content/resources";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(resourcesPage.seo.title, resourcesPage.seo.description);

export default function ResourcesPage() {
  return (
    <PageShell title={resourcesPage.hero.title} description={resourcesPage.hero.description}>
      <section style={{ display: "grid", gap: 32 }}>
        {resourcesPage.orderCta ? (
          <section
            style={{
              padding: 22,
              borderRadius: 24,
              border: "1px solid var(--border)",
              background: "var(--surface)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "grid", gap: 4 }}>
              <strong>{resourcesPage.orderCta.icon}</strong>
              <span>Need a tailored reading list or recommendation?</span>
            </div>
            <a
              href={resourcesPage.orderCta.href}
              style={{
                padding: "12px 18px",
                borderRadius: 999,
                background: "var(--accent)",
                color: "var(--accent-foreground)",
              }}
            >
              {resourcesPage.orderCta.label}
            </a>
          </section>
        ) : null}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 18,
          }}
        >
          {resourcesPage.books.map((book) => (
            <article
              key={book.title}
              style={{
                padding: 22,
                borderRadius: 24,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                display: "grid",
                gap: 10,
              }}
            >
              <h2 style={{ margin: 0, fontSize: 24 }}>{book.title}</h2>
              {book.author ? <p style={{ margin: 0, fontWeight: 600 }}>{book.author}</p> : null}
              {book.description ? <p style={{ margin: 0 }}>{book.description}</p> : null}
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
