import { ContactTrigger } from "@/components/contact/contact-dialog";
import { site } from "@/content/site";

export function ContactPanel() {
  return <ContactTrigger size="lg">{site.contactSection.ctaLabel}</ContactTrigger>;
}
