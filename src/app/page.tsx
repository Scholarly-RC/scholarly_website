import { ContactPanel } from "@/components/contact/contact-panel";
import { PageShell } from "@/components/layout/page-shell";
import { homePage } from "@/content/home";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(homePage.seo.title, homePage.seo.description);

export default function HomePage() {
  return (
    <PageShell title={homePage.hero.title} description={homePage.hero.description}>
      <section style={{ display: "grid", gap: 40 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a
            href={homePage.hero.primaryCta.href}
            style={{
              padding: "12px 18px",
              background: "var(--accent)",
              color: "var(--accent-foreground)",
              borderRadius: 999,
            }}
          >
            {homePage.hero.primaryCta.label}
          </a>
          <a
            href={homePage.hero.secondaryCta.href}
            style={{
              padding: "12px 18px",
              border: "1px solid var(--border)",
              borderRadius: 999,
              background: "var(--surface)",
            }}
          >
            {homePage.hero.secondaryCta.label}
          </a>
        </div>
        <section style={{ display: "grid", gap: 16 }}>
          <h2 style={{ margin: 0, fontSize: 32 }}>{homePage.features.title}</h2>
          {homePage.features.description ? (
            <p style={{ margin: 0, fontSize: 18, maxWidth: 760 }}>
              {homePage.features.description}
            </p>
          ) : null}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 18,
            }}
          >
            {homePage.features.items.map((item) => (
              <article
                key={item.title}
                style={{
                  padding: 20,
                  border: "1px solid var(--border)",
                  borderRadius: 24,
                  background: "var(--surface)",
                  display: "grid",
                  gap: 10,
                }}
              >
                {item.icon ? (
                  <span
                    style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "0.08em" }}
                  >
                    {item.icon}
                  </span>
                ) : null}
                <h3 style={{ margin: 0, fontSize: 22 }}>{item.title}</h3>
                <p style={{ margin: 0 }}>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section style={{ display: "grid", gap: 16 }}>
          <h2 style={{ margin: 0, fontSize: 32 }}>Client Perspective</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 18,
            }}
          >
            {homePage.testimonials.map((testimonial) => (
              <blockquote
                key={`${testimonial.name}-${testimonial.role}`}
                style={{
                  margin: 0,
                  padding: 24,
                  borderRadius: 24,
                  background: "#efe7d9",
                  border: "1px solid var(--border)",
                  display: "grid",
                  gap: 14,
                }}
              >
                <p style={{ margin: 0, fontSize: 18 }}>"{testimonial.quote}"</p>
                <footer style={{ display: "grid", gap: 2 }}>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
        <section
          id={site.contactSection.id}
          style={{
            padding: 28,
            borderRadius: 28,
            background: "linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%)",
            color: "#f7f3eb",
            display: "grid",
            gap: 12,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 32 }}>{site.contactSection.title}</h2>
          <p style={{ margin: 0, maxWidth: 760 }}>{site.contactSection.description}</p>
          <ContactPanel />
        </section>
      </section>
    </PageShell>
  );
}
