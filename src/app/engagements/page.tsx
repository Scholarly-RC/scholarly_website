import { PageShell } from "@/components/layout/page-shell";
import { engagementsPage } from "@/content/engagements";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(engagementsPage.seo.title, engagementsPage.seo.description);

export default function EngagementsPage() {
  return (
    <PageShell title={engagementsPage.hero.title} description={engagementsPage.hero.description}>
      <section style={{ display: "grid", gap: 16 }}>
        {engagementsPage.sectionTitle ? (
          <h2 style={{ margin: 0, fontSize: 32 }}>{engagementsPage.sectionTitle}</h2>
        ) : null}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 18,
          }}
        >
          {engagementsPage.engagements.map((engagement) => (
            <article
              key={engagement.client}
              style={{
                padding: 22,
                borderRadius: 24,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                display: "grid",
                gap: 10,
              }}
            >
              <h3 style={{ margin: 0, fontSize: 24 }}>{engagement.client}</h3>
              <p style={{ margin: 0 }}>{engagement.summary}</p>
              <span style={{ fontSize: 14, opacity: 0.75 }}>
                {engagement.images?.length
                  ? `${engagement.images.length} image slots reserved`
                  : "Photos to be added later"}
              </span>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
