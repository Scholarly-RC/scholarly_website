import { ContactPanel } from "@/components/contact/contact-panel";
import { Eyebrow, Section } from "@/components/ui/section";
import { site } from "@/content/site";

export function ContactSection() {
  return (
    <Section tone="raised" id={site.contactSection.id}>
      <div className="grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <Eyebrow>{site.contactSection.title}</Eyebrow>
          <h2
            className="mt-2.5 font-display text-3xl font-medium md:text-4xl"
            style={{ textWrap: "balance" }}
          >
            Partner with us to turn challenges into opportunities.
          </h2>
          <p className="mt-3.5 max-w-[46ch] text-ink-soft">{site.contactSection.description}</p>
        </div>
        <ContactPanel />
      </div>
    </Section>
  );
}
