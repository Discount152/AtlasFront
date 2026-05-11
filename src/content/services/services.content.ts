import type { Service } from "@/features/services/types/service.types";

/** Authoritative service line items for `/services` and `/services/[slug]`. */
export const services: Service[] = [
  {
    slug: "brand-positioning",
    title: "Brand positioning",
    description:
      "Clarify your story, voice, and visual cues so every page reinforces trust before a visitor scrolls.",
  },
  {
    slug: "custom-web-design",
    title: "Custom web design",
    description:
      "Premium layouts, responsive grids, and motion-ready structure tuned for service businesses.",
  },
  {
    slug: "conversion-focused-copy",
    title: "Conversion-focused copy",
    description:
      "Headlines, service descriptions, and CTAs that respect your craft while guiding visitors to act.",
  },
  {
    slug: "ongoing-care",
    title: "Ongoing care",
    description:
      "Lightweight retainers for updates, analytics reviews, and seasonal refreshes without the chaos.",
  },
];
