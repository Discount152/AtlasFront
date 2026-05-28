import type { Service } from "@/features/services/types/service.types";

const defaultDetailBody =
  "This service uses static TypeScript content in the starter. Replace copy per client, or swap the data helper for a CMS adapter when that module ships.";

/** Authoritative service line items for `/services` and `/services/[slug]`. */
export const services: Service[] = [
  {
    slug: "brand-positioning",
    title: "Brand positioning",
    description:
      "Clarify your story, voice, and visual cues so every page reinforces trust before a visitor scrolls.",
    detailBody: defaultDetailBody,
  },
  {
    slug: "custom-web-design",
    title: "Custom web design",
    description:
      "Premium layouts, responsive grids, and motion-ready structure tuned for service businesses.",
    detailBody: defaultDetailBody,
  },
  {
    slug: "conversion-focused-copy",
    title: "Conversion-focused copy",
    description:
      "Headlines, service descriptions, and CTAs that respect your craft while guiding visitors to act.",
    detailBody: defaultDetailBody,
  },
  {
    slug: "ongoing-care",
    title: "Ongoing care",
    description:
      "Lightweight retainers for updates, analytics reviews, and seasonal refreshes without the chaos.",
    detailBody: defaultDetailBody,
  },
];
