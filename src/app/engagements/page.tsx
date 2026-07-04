import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Section, SectionHead } from "@/components/ui/section";
import { engagementsPage } from "@/content/engagements";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(engagementsPage.seo.title, engagementsPage.seo.description);

export default function EngagementsPage() {
  return (
    <PageShell title={engagementsPage.hero.title} description={engagementsPage.hero.description}>
      <Section>
        {engagementsPage.sectionTitle ? (
          <SectionHead eyebrow="Selected Work" title={engagementsPage.sectionTitle} />
        ) : null}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {engagementsPage.engagements.map((engagement) => (
            <Card key={engagement.client}>
              <h3 className="font-display text-lg font-semibold">{engagement.client}</h3>
              <p className="mt-2 text-[14.5px] text-ink-soft">{engagement.summary}</p>
              <span className="mt-4 block font-mono text-xs uppercase tracking-wide text-ink-soft/70">
                {engagement.images?.length
                  ? `${engagement.images.length} image slots reserved`
                  : "Photos to be added later"}
              </span>
            </Card>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
