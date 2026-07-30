import { EngagementGallery } from "@/components/engagements/engagement-gallery";
import { PageShell } from "@/components/layout/page-shell";
import { Section } from "@/components/ui/section";
import { engagementsPage } from "@/content/engagements";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(engagementsPage.seo.title, engagementsPage.seo.description);

export default function EngagementsPage() {
  return (
    <PageShell title={engagementsPage.hero.title} description={engagementsPage.hero.description}>
      {engagementsPage.engagements.length ? (
        <Section>
          <div className="grid gap-16 md:gap-24">
            {engagementsPage.engagements.map((engagement) => (
              <article key={engagement.id}>
                <EngagementGallery engagement={engagement} />
              </article>
            ))}
          </div>
        </Section>
      ) : null}
    </PageShell>
  );
}
