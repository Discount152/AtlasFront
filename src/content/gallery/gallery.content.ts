import type { GalleryItem } from "@/features/gallery/types/gallery.types";

export const galleryPageContent = {
  eyebrow: "Visuals",
  title: "Gallery",
  intro:
    "Visual placeholders for case studies and studio work. Swap in real photography when assets are ready—no upload pipeline in Core yet.",
  ctaPrimary: {
    label: "Discuss a shoot",
    href: "/contact",
  },
  ctaSecondary: {
    label: "View services",
    href: "/services",
  },
} as const;

/**
 * Starter gallery items may omit `image` until a client project adds real
 * public assets (e.g. `public/images/gallery/*.webp`). See docs/assets-and-media.md.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "studio-session-01",
    title: "Studio consultation",
    description:
      "Discovery workshop notes translated into a modular site map.",
    category: "Process",
  },
  {
    id: "craft-detail-02",
    title: "Craft detail",
    description:
      "Macro photography highlighting materials and finishes.",
    category: "Detail",
  },
  {
    id: "client-experience-03",
    title: "Client experience",
    description:
      "Wayfinding and lighting design captured for the gallery module.",
    category: "Spaces",
  },
];
