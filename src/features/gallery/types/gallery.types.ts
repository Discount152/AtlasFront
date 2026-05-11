export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  imageAlt: string;
  /** Optional grouping label for static grids. */
  category?: string;
};
