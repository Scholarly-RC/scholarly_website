import Link from "next/link";

import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header style={{ borderBottom: "1px solid var(--border)" }}>
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "20px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 24,
          flexWrap: "wrap",
        }}
      >
        <Link href="/" style={{ fontWeight: 700 }}>
          {site.name}
        </Link>
        <nav aria-label="Primary navigation">
          <ul
            style={{
              display: "flex",
              gap: 16,
              listStyle: "none",
              padding: 0,
              margin: 0,
              flexWrap: "wrap",
            }}
          >
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
