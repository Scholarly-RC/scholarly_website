import { PageShell } from "@/components/layout/page-shell";
import { careersPage } from "@/content/careers";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(careersPage.seo.title, careersPage.seo.description);

export default function CareersPage() {
  return (
    <PageShell title={careersPage.hero.title} description={careersPage.hero.description}>
      <section style={{ display: "grid", gap: 36 }}>
        {careersPage.perksSection ? (
          <section style={{ display: "grid", gap: 16 }}>
            <h2 style={{ margin: 0, fontSize: 32 }}>{careersPage.perksSection.title}</h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 18,
              }}
            >
              {careersPage.perks.map((perk) => (
                <article
                  key={perk.title}
                  style={{
                    padding: 20,
                    borderRadius: 24,
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    display: "grid",
                    gap: 10,
                  }}
                >
                  {perk.icon ? <span>{perk.icon}</span> : null}
                  <h3 style={{ margin: 0, fontSize: 22 }}>{perk.title}</h3>
                  <p style={{ margin: 0 }}>{perk.description}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}
        <section style={{ display: "grid", gap: 16 }}>
          <h2 style={{ margin: 0, fontSize: 32 }}>Role Snapshot</h2>
          <div style={{ display: "grid", gap: 18 }}>
            {careersPage.openings.map((opening) => (
              <article
                key={opening.title}
                style={{
                  padding: 22,
                  borderRadius: 24,
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                }}
              >
                <h3 style={{ marginTop: 0, marginBottom: 8, fontSize: 24 }}>{opening.title}</h3>
                <p style={{ margin: 0 }}>{opening.summary}</p>
              </article>
            ))}
          </div>
        </section>
        {careersPage.openingsSection ? (
          <section style={{ display: "grid", gap: 16 }}>
            <h2 style={{ margin: 0, fontSize: 32 }}>{careersPage.openingsSection.title}</h2>
            <p style={{ margin: 0, maxWidth: 760 }}>{careersPage.openingsSection.description}</p>
            <div style={{ display: "grid", gap: 18 }}>
              {careersPage.openingsSection.items.map((item) => (
                <article
                  key={item.title}
                  style={{
                    padding: 22,
                    borderRadius: 24,
                    border: "1px solid var(--border)",
                    background: "#fffaf2",
                    display: "grid",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: 24 }}>{item.title}</h3>
                    <span>{item.postedRelative}</span>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8 }}>
                    {item.qualifications.map((qualification) => (
                      <li key={qualification}>{qualification}</li>
                    ))}
                  </ul>
                  <p style={{ margin: 0, fontWeight: 600 }}>{item.instruction}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </section>
    </PageShell>
  );
}
