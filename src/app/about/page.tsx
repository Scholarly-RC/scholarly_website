import { PageShell } from "@/components/layout/page-shell";
import { aboutPage } from "@/content/about";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(aboutPage.seo.title, aboutPage.seo.description);

export default function AboutPage() {
  return (
    <PageShell title={aboutPage.hero.title} description={aboutPage.hero.description}>
      <section style={{ display: "grid", gap: 36 }}>
        <section
          style={{
            display: "grid",
            gap: 16,
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            alignItems: "start",
          }}
        >
          <div style={{ display: "grid", gap: 8 }}>
            <p
              style={{
                margin: 0,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                fontSize: 12,
              }}
            >
              {aboutPage.founder.role}
            </p>
            <h2 style={{ margin: 0, fontSize: 32 }}>{aboutPage.founder.name}</h2>
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            {aboutPage.founder.bio.map((paragraph) => (
              <p key={paragraph} style={{ margin: 0 }}>
                {paragraph}
              </p>
            ))}
          </div>
        </section>
        <section style={{ display: "grid", gap: 16 }}>
          <h2 style={{ margin: 0, fontSize: 32 }}>{aboutPage.team.title}</h2>
          {aboutPage.team.description ? (
            <p style={{ margin: 0 }}>{aboutPage.team.description}</p>
          ) : null}
          <div style={{ display: "grid", gap: 8 }}>
            {aboutPage.team.foundersSectionTitle ? (
              <h3 style={{ margin: 0, fontSize: 20 }}>{aboutPage.team.foundersSectionTitle}</h3>
            ) : null}
            {aboutPage.team.membersSectionTitle ? (
              <p style={{ margin: 0, opacity: 0.8 }}>{aboutPage.team.membersSectionTitle}</p>
            ) : null}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 18,
            }}
          >
            {aboutPage.team.members.map((member) => (
              <article
                key={`${member.name}-${member.role}`}
                style={{
                  padding: 20,
                  borderRadius: 24,
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                  display: "grid",
                  gap: 8,
                }}
              >
                <h3 style={{ margin: 0, fontSize: 22 }}>{member.name}</h3>
                <p style={{ margin: 0 }}>{member.role}</p>
              </article>
            ))}
          </div>
        </section>
        <section style={{ display: "grid", gap: 16 }}>
          <h2 style={{ margin: 0, fontSize: 32 }}>{aboutPage.faq.title}</h2>
          <div style={{ display: "grid", gap: 14 }}>
            {aboutPage.faq.items.map((item) => (
              <article
                key={item.question}
                style={{
                  padding: 20,
                  borderRadius: 20,
                  background: "#fffaf2",
                  border: "1px solid var(--border)",
                  display: "grid",
                  gap: 8,
                }}
              >
                <h3 style={{ margin: 0, fontSize: 20 }}>{item.question}</h3>
                <p style={{ margin: 0 }}>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </PageShell>
  );
}
