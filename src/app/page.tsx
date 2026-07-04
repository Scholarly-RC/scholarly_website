import { ContactPanel } from "@/components/contact/contact-panel";
import { HeroMotif } from "@/components/home/hero-motif";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow, Section, SectionHead } from "@/components/ui/section";
import { homePage } from "@/content/home";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata(homePage.seo.title, homePage.seo.description);

const FEATURE_GLYPHS = ["◔", "◇", "◈", "◐", "◑", "◉"];

export default function HomePage() {
  return (
    <main>
      <section className="py-20 md:py-24">
        <Container>
          <div className="grid gap-16 md:grid-cols-[1.5fr_0.9fr] md:items-start">
            <div>
              <Eyebrow>Strategy &amp; Research Consultancy</Eyebrow>
              <h1
                className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.08] md:text-6xl"
                style={{ textWrap: "balance" }}
              >
                {homePage.hero.title}
              </h1>
              <p className="mt-6 max-w-[54ch] text-lg text-ink-soft">{homePage.hero.description}</p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <Button asChild size="lg">
                  <a href={homePage.hero.primaryCta.href}>{homePage.hero.primaryCta.label} →</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={homePage.hero.secondaryCta.href}>{homePage.hero.secondaryCta.label}</a>
                </Button>
              </div>
            </div>
            <aside className="rounded-[3px] border border-line bg-paper-raised p-6">
              <HeroMotif />
              <dl className="mt-4 grid gap-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-soft">Engagements led</dt>
                  <dd className="font-mono font-semibold text-forest-mid">120+</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-line pt-3">
                  <dt className="text-ink-soft">Sectors served</dt>
                  <dd className="text-right font-mono font-semibold text-forest-mid">
                    Education · Mission-driven orgs
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-line pt-3">
                  <dt className="text-ink-soft">Approach</dt>
                  <dd className="text-right font-mono font-semibold text-forest-mid">
                    Analysis → Plan → Execution
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHead
          eyebrow="How We Create Value"
          title={homePage.features.title}
          lede={homePage.features.description}
        />
        <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
          {homePage.features.items.map((item, index) => (
            <article
              key={item.title}
              className={cn(
                "flex flex-col gap-3.5 p-7",
                index % 3 === 1 ? "bg-paper-raised" : "bg-paper",
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line-strong text-brass">
                {FEATURE_GLYPHS[index % FEATURE_GLYPHS.length]}
              </span>
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="text-[14.5px] text-ink-soft">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="forest">
        <SectionHead
          eyebrow="Client Perspective"
          title="What partners say after the work is done."
          tone="forest"
        />
        <div className="grid gap-7 md:grid-cols-3">
          {homePage.testimonials.map((testimonial) => (
            <blockquote
              key={`${testimonial.name}-${testimonial.role}`}
              className="border-l-2 border-brass-bright pl-5"
            >
              <p className="font-display text-lg italic leading-snug">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <footer className="mt-4 text-[13.5px] text-on-forest-soft">
                <strong className="block font-sans font-semibold text-on-forest">
                  {testimonial.name}
                </strong>
                {testimonial.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </Section>

      <Section tone="raised" id={site.contactSection.id}>
        <div className="grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <Eyebrow>{site.contactSection.title}</Eyebrow>
            <h2
              className="mt-2.5 font-display text-3xl font-medium md:text-4xl"
              style={{ textWrap: "balance" }}
            >
              Tell us about your organization and the challenge in front of it.
            </h2>
            <p className="mt-3.5 max-w-[46ch] text-ink-soft">{site.contactSection.description}</p>
          </div>
          <ContactPanel />
        </div>
      </Section>
    </main>
  );
}
