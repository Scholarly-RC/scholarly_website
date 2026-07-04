import {
  ClipboardCheck,
  GraduationCap,
  MessageSquare,
  Search,
  Settings2,
  Target,
} from "lucide-react";
import Image from "next/image";

import { ContactPanel } from "@/components/contact/contact-panel";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow, Section, SectionHead } from "@/components/ui/section";
import { homePage } from "@/content/home";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata(homePage.seo.title, homePage.seo.description);

const FEATURE_ICONS: Record<string, typeof Target> = {
  insights: Target,
  search: Search,
  hub: Settings2,
  school: GraduationCap,
  forum: MessageSquare,
  task_alt: ClipboardCheck,
};

export default function HomePage() {
  return (
    <main>
      <section className="py-20 md:py-24">
        <Container>
          <div className="grid gap-16 md:grid-cols-[1.1fr_1fr] md:items-stretch">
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
            <aside className="relative min-h-[420px] overflow-hidden rounded-[3px] border border-line bg-paper-raised">
              <Image
                src="/images/homepage.webp"
                alt="Two consultants at a whiteboard turning a tangled problem into a clear, ordered path forward"
                fill
                priority
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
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
          {homePage.features.items.map((item, index) => {
            const Icon = (item.icon && FEATURE_ICONS[item.icon]) || Target;
            return (
              <article
                key={item.title}
                className={cn(
                  "flex flex-col gap-3.5 p-7",
                  index % 3 === 1 ? "bg-paper-raised" : "bg-paper",
                )}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line-strong text-brass">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="text-[14.5px] text-ink-soft">{item.description}</p>
              </article>
            );
          })}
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
