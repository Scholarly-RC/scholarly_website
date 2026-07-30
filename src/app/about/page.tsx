import { ChevronDown } from "lucide-react";
import Image from "next/image";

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
        <SectionHead eyebrow="Leadership" title="Meet our founder." />
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.6fr]">
          <div>
            {aboutPage.founder.image ? (
              <div className="relative mb-6 aspect-square max-w-[280px] overflow-hidden rounded-[3px] border border-line bg-paper-raised">
                <Image
                  src={aboutPage.founder.image}
                  alt={`Portrait of ${aboutPage.founder.name}`}
                  fill
                  sizes="(min-width: 768px) 28vw, 280px"
                  className="object-cover object-top"
                />
              </div>
            ) : null}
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

      <Section>
        <SectionHead
          eyebrow="Our Team"
          title={aboutPage.team.title}
          lede={aboutPage.team.description}
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {aboutPage.team.members.map((member) => (
            <Card
              key={`${member.name}-${member.role}`}
              className="group p-6 transition-colors duration-300 hover:border-brass md:p-7"
            >
              <div className="flex items-center gap-5">
                {member.image ? (
                  <div className="relative size-24 shrink-0 overflow-hidden border border-line bg-paper-raised md:size-28">
                    <Image
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes="112px"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                ) : null}
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold leading-snug">{member.name}</h3>
                  <p className="mt-2 text-sm text-brass">{member.role}</p>
                  <span
                    aria-hidden="true"
                    className="mt-4 block h-px w-10 bg-brass transition-[width] duration-500 group-hover:w-20"
                  />
                </div>
              </div>
              {member.description ? (
                <div className="mt-6 grid gap-4 border-t border-line pt-6 text-sm leading-relaxed text-ink-soft">
                  {member.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="FAQ" title={aboutPage.faq.title} />
        <div className="divide-y divide-line border-y border-line">
          {aboutPage.faq.items.map((item, index) => (
            <details key={item.question} open={index === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-semibold transition-colors hover:text-brass focus-visible:outline-none focus-visible:text-brass md:py-7">
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-brass transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-open:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <p className="pb-6 text-[14.5px] leading-relaxed text-ink-soft md:pb-7">
                    {item.answer}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
