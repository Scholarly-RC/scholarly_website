import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Section, SectionHead } from "@/components/ui/section";
import { careersPage } from "@/content/careers";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(careersPage.seo.title, careersPage.seo.description);

export default function CareersPage() {
  return (
    <PageShell title={careersPage.hero.title} description={careersPage.hero.description}>
      {careersPage.perksSection ? (
        <Section>
          <SectionHead eyebrow="Why Scholarly" title={careersPage.perksSection.title} />
          <div className="grid gap-5 md:grid-cols-3">
            {careersPage.perks.map((perk) => (
              <Card key={perk.title}>
                <h3 className="font-display text-lg font-semibold">{perk.title}</h3>
                <p className="mt-2 text-[14.5px] text-ink-soft">{perk.description}</p>
              </Card>
            ))}
          </div>
        </Section>
      ) : null}

      {careersPage.openings.length ? (
        <Section tone="raised">
          <SectionHead eyebrow="Roles" title="Role Snapshot" />
          <div className="grid gap-4">
            {careersPage.openings.map((opening) => (
              <Card key={opening.title}>
                <h3 className="font-display text-lg font-semibold">{opening.title}</h3>
                <p className="mt-1.5 text-[14.5px] text-ink-soft">{opening.summary}</p>
              </Card>
            ))}
          </div>
        </Section>
      ) : null}

      {careersPage.openingsSection?.items.length ? (
        <Section>
          <SectionHead
            eyebrow="Apply"
            title={careersPage.openingsSection.title}
            lede={careersPage.openingsSection.description}
          />
          <div className="grid gap-5">
            {careersPage.openingsSection.items.map((item) => (
              <Card key={item.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                  <span className="font-mono text-xs uppercase tracking-wide text-ink-soft">
                    {item.postedRelative}
                  </span>
                </div>
                <ul className="mt-3 grid gap-2 text-[14.5px] text-ink-soft">
                  {item.qualifications.map((qualification) => (
                    <li key={qualification} className="flex gap-2">
                      <span className="text-brass">—</span>
                      {qualification}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-semibold text-ink">{item.instruction}</p>
              </Card>
            ))}
          </div>
        </Section>
      ) : null}
    </PageShell>
  );
}
