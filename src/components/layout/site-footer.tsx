import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", marginTop: 64 }}>
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "32px 24px 48px",
          display: "grid",
          gap: 20,
        }}
      >
        <strong>{site.name}</strong>
        <p style={{ margin: 0, maxWidth: 760 }}>{site.footer.description}</p>
        {site.footer.descriptions?.map((paragraph) => (
          <p key={paragraph} style={{ margin: 0, maxWidth: 760 }}>
            {paragraph}
          </p>
        ))}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 20,
          }}
        >
          <section style={{ display: "grid", gap: 8 }}>
            <h2 style={{ margin: 0, fontSize: 16 }}>{site.footer.addressTitle ?? "Address"}</h2>
            {site.footer.address.map((line) => (
              <p key={line} style={{ margin: 0 }}>
                {line}
              </p>
            ))}
          </section>
          <section style={{ display: "grid", gap: 8 }}>
            <h2 style={{ margin: 0, fontSize: 16 }}>{site.footer.contactTitle ?? "Contact"}</h2>
            <a href={`mailto:${site.footer.email}`}>{site.footer.email}</a>
            {site.footer.phone ? <p style={{ margin: 0 }}>{site.footer.phone}</p> : null}
          </section>
        </div>
      </div>
    </footer>
  );
}
