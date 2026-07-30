import { Pin } from "lucide-react";

import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Section, SectionHead } from "@/components/ui/section";
import { servicesPage } from "@/content/services";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(servicesPage.seo.title, servicesPage.seo.description);

export default function ServicesPage() {
  return (
    <PageShell title={servicesPage.hero.title} description={servicesPage.hero.description}>
      <Section>
        <SectionHead
          eyebrow="What We Offer"
          title={servicesPage.intro.title}
          lede={servicesPage.intro.description}
        />
        {servicesPage.categories?.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {servicesPage.categories.map((category) => (
              <Card key={category.name}>
                <div className="flex items-start gap-2.5">
                  <Pin
                    className="mt-1 h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    style={{ color: category.color }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-semibold">{category.name}</h3>
                </div>
                <ul className="mt-3 grid gap-2 text-[14.5px] text-ink-soft">
                  {category.items.map((item) => (
                    <li key={item.name} className="flex gap-2">
                      <span className="text-brass">—</span>
                      {item.name}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        ) : null}
      </Section>
    </PageShell>
  );
}
