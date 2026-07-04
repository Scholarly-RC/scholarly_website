import { PageShell } from "@/components/layout/page-shell";
import { servicesPage } from "@/content/services";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(servicesPage.seo.title, servicesPage.seo.description);

export default function ServicesPage() {
  return (
    <PageShell title={servicesPage.hero.title} description={servicesPage.hero.description}>
      <section style={{ display: "grid", gap: 36 }}>
        <section style={{ display: "grid", gap: 16 }}>
          <h2 style={{ margin: 0, fontSize: 32 }}>{servicesPage.intro.title}</h2>
          <p style={{ margin: 0, maxWidth: 760 }}>{servicesPage.intro.description}</p>
          <div style={{ display: "grid", gap: 18 }}>
            {servicesPage.services.map((service) => (
              <article
                key={service.slug}
                style={{
                  padding: 22,
                  borderRadius: 24,
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                  display: "grid",
                  gap: 10,
                }}
              >
                <h3 style={{ margin: 0, fontSize: 24 }}>{service.title}</h3>
                <p style={{ margin: 0, fontWeight: 600 }}>{service.summary}</p>
                {service.body.map((paragraph) => (
                  <p key={paragraph} style={{ margin: 0 }}>
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </section>
        {servicesPage.categories?.length ? (
          <section style={{ display: "grid", gap: 16 }}>
            <h2 style={{ margin: 0, fontSize: 32 }}>Service Categories</h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 18,
              }}
            >
              {servicesPage.categories.map((category) => (
                <article
                  key={category.name}
                  style={{
                    padding: 20,
                    borderRadius: 24,
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    display: "grid",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      display: "inline-block",
                      padding: "8px 12px",
                      borderRadius: 999,
                      background: category.color,
                      color: "#fff",
                      width: "fit-content",
                    }}
                  >
                    {category.icon}
                  </div>
                  <h3 style={{ margin: 0, fontSize: 22 }}>{category.name}</h3>
                  <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8 }}>
                    {category.items.map((item) => (
                      <li key={item.name}>{item.name}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </section>
    </PageShell>
  );
}
