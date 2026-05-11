import type { GalleryItem } from "@/features/gallery/types/gallery.types";

export const galleryPageContent = {
  title: "Gallery",
  intro:
    "Visual placeholders for case studies and studio work. Swap in real photography when assets are ready—no upload pipeline in Core yet.",
} as const;

export const galleryItems: GalleryItem[] = [
  {
    id: "studio-session-01",
    title: "Studio consultation",
    caption: "Discovery workshop notes translated into a modular site map.",
    imageAlt: "Team collaborating on a wall of sketches",
    category: "Process",
  },
  {
    id: "craft-detail-02",
    title: "Craft detail",
    caption: "Macro photography highlighting materials and finishes.",
    imageAlt: "Close-up of artisan materials on a workbench",
    category: "Detail",
  },
  {
    id: "client-experience-03",
    title: "Client experience",
    caption: "Wayfinding and lighting design captured for the gallery module.",
    imageAlt: "Bright reception area with branded signage",
    category: "Spaces",
  },
];
