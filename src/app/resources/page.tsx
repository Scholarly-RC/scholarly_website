import Image from "next/image";

import { PageShell } from "@/components/layout/page-shell";
import { Section, SectionHead } from "@/components/ui/section";
import { resourcesPage } from "@/content/resources";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(resourcesPage.seo.title, resourcesPage.seo.description);

export default function ResourcesPage() {
  return (
    <PageShell title={resourcesPage.hero.title} description={resourcesPage.hero.description}>
      <Section>
        <SectionHead
          eyebrow="Scholarly Publications"
          title="Selected publications"
          lede="Books and workbooks developed to support learning, research, and professional growth."
        />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {resourcesPage.publications.map((publication, index) => (
            <article key={publication.title} className="group">
              <div className="relative aspect-[3/4] overflow-hidden border border-line bg-paper-raised p-3 transition-transform duration-300 ease-out motion-reduce:transition-none sm:group-hover:-translate-y-1">
                <Image
                  src={publication.image}
                  alt={publication.alt}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain p-3"
                />
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold leading-snug text-ink">
                {publication.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brass">{publication.author}</p>
            </article>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
