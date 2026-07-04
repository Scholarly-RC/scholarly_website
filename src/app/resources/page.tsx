import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { resourcesPage } from "@/content/resources";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(resourcesPage.seo.title, resourcesPage.seo.description);

export default function ResourcesPage() {
  return (
    <PageShell title={resourcesPage.hero.title} description={resourcesPage.hero.description}>
      <Section>
        {resourcesPage.orderCta ? (
          <div className="mb-12 flex flex-wrap items-center justify-between gap-5 rounded-[3px] border border-line-strong bg-paper-raised px-7 py-6">
            <p className="text-ink">Need a tailored reading list or recommendation?</p>
            <Button asChild>
              <a href={resourcesPage.orderCta.href}>{resourcesPage.orderCta.label}</a>
            </Button>
          </div>
        ) : null}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resourcesPage.books.map((book) => (
            <Card key={book.title}>
              <h2 className="font-display text-lg font-semibold">{book.title}</h2>
              {book.author ? (
                <p className="mt-1 text-sm font-semibold text-brass">{book.author}</p>
              ) : null}
              {book.description ? (
                <p className="mt-3 text-[14.5px] text-ink-soft">{book.description}</p>
              ) : null}
            </Card>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
