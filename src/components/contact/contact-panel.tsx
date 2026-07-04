import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function ContactPanel() {
  return (
    <Button asChild size="lg">
      <a href={`mailto:${site.footer.email}`}>{site.contactSection.ctaLabel}</a>
    </Button>
  );
}
