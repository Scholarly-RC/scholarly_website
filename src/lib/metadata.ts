import type { Metadata } from "next";

import { site } from "@/content/site";

export function buildMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    metadataBase: new URL(site.url),
    openGraph: {
      title,
      description,
      type: "website",
      images: [site.seo.ogImage],
    },
  };
}
