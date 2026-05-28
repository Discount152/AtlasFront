import type { GalleryItem } from "@/features/gallery/types/gallery.types";
import { GalleryCard } from "@/features/gallery/components/gallery-card";

export type GalleryGridProps = {
  items: readonly GalleryItem[];
};

export function GalleryGrid({ items }: GalleryGridProps) {
  if (items.length === 0) {
    return (
      <p className="text-muted-foreground">
        No gallery items have been added yet.
      </p>
    );
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.id}>
          <GalleryCard item={item} />
        </li>
      ))}
    </ul>
  );
}
