import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Section, SectionHead } from "@/components/ui/section";
import { aboutPage } from "@/content/about";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(aboutPage.seo.title, aboutPage.seo.description);

export default function AboutPage() {
  return (
    <PageShell title={aboutPage.hero.title} description={aboutPage.hero.description}>
      <Section>
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.6fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-brass">
              {aboutPage.founder.role}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium">{aboutPage.founder.name}</h2>
          </div>
          <div className="grid gap-4 text-ink-soft">
            {aboutPage.founder.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="raised">
        <SectionHead
          eyebrow="Our Team"
          title={aboutPage.team.title}
          lede={aboutPage.team.description}
        />
        {aboutPage.team.foundersSectionTitle || aboutPage.team.membersSectionTitle ? (
          <div className="mb-8 flex flex-wrap gap-8 border-b border-line pb-6 text-sm">
            {aboutPage.team.foundersSectionTitle ? (
              <span className="font-semibold text-ink">{aboutPage.team.foundersSectionTitle}</span>
            ) : null}
            {aboutPage.team.membersSectionTitle ? (
              <span className="text-ink-soft">{aboutPage.team.membersSectionTitle}</span>
            ) : null}
          </div>
        ) : null}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {aboutPage.team.members.map((member) => (
            <Card key={`${member.name}-${member.role}`}>
              <h3 className="font-display text-lg font-semibold">{member.name}</h3>
              <p className="mt-1.5 text-sm text-ink-soft">{member.role}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="FAQ" title={aboutPage.faq.title} />
        <div className="grid gap-4">
          {aboutPage.faq.items.map((item) => (
            <Card key={item.question} raised>
              <h3 className="font-display text-lg font-semibold">{item.question}</h3>
              <p className="mt-2 text-[14.5px] text-ink-soft">{item.answer}</p>
            </Card>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
