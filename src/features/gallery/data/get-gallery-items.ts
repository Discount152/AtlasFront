import { galleryItems } from "../../../content/gallery/gallery.content";
import type { GalleryItem } from "../types/gallery.types";

export function getGalleryItems(): GalleryItem[] {
  return galleryItems;
}
