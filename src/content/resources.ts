import type { Seo } from "@/content/types";

export const resourcesPage: {
  seo: Seo;
  hero: { title: string; description: string; images?: string[] };
  orderCta?: { label: string; icon: string; href: string };
  books: {
    title: string;
    author?: string;
    description?: string;
    infoHtml?: string;
    orderUrl?: string;
  }[];
} = {
  seo: {
    title: "Scholarly Impact Consulting Co. | Resources - Curated Insights for Professionals",
    description:
      "Explore Scholarly Impact Consulting Co.'s curated selection of books and resources designed to empower professionals, entrepreneurs, and researchers with data-driven strategies and industry expertise.",
  },
  hero: {
    title: "Resources for thoughtful practitioners and growing teams.",
    description:
      "This page features selected books and reference materials that align with our focus on strategy, operations, research, and professional growth.",
    images: ["/images/resources/hero-1.webp", "/images/resources/hero-2.webp"],
  },
  orderCta: {
    label: "Request a Recommendation",
    icon: "shopping_bag",
    href: "/#contact",
  },
  books: [
    {
      title: "Good Strategy Bad Strategy",
      author: "Richard Rumelt",
      description:
        "A useful guide for understanding the difference between vague ambition and real strategic thinking.",
      infoHtml:
        "<p><strong>Why it matters:</strong> This book is especially useful for leaders who need to diagnose difficult situations and focus on what actually moves the work forward.</p>",
    },
    {
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      description:
        "A foundational resource on judgment, bias, and decision-making under uncertainty.",
      infoHtml:
        "<p><strong>Why it matters:</strong> Teams making high-stakes decisions benefit from understanding how judgment works and where it can break down.</p>",
    },
    {
      title: "The Goal",
      author: "Eliyahu M. Goldratt",
      description:
        "A practical, systems-oriented way to think about constraints, flow, and operational performance.",
      infoHtml:
        "<p><strong>Why it matters:</strong> This is a useful introduction for teams trying to improve delivery and identify what is actually limiting performance.</p>",
    },
  ],
};
