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
        <div className="grid gap-5">
          {servicesPage.services.map((service) => (
            <Card key={service.slug} className="md:grid md:grid-cols-[1fr_2fr] md:gap-8">
              <h3 className="font-display text-xl font-semibold">{service.title}</h3>
              <div className="mt-3 grid gap-3 md:mt-0">
                <p className="font-semibold text-ink">{service.summary}</p>
                {service.body.map((paragraph) => (
                  <p key={paragraph} className="text-[14.5px] text-ink-soft">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {servicesPage.categories?.length ? (
        <Section tone="raised">
          <SectionHead eyebrow="Specialties" title="Service Categories" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {servicesPage.categories.map((category) => (
              <Card key={category.name}>
                <span
                  className="mb-3 inline-flex h-2.5 w-2.5 rounded-full"
                  style={{ background: category.color }}
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-semibold">{category.name}</h3>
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
        </Section>
      ) : null}
    </PageShell>
  );
}
