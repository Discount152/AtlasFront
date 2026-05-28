export type GalleryImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type GalleryItem = {
  id: string;
  title: string;
  description?: string;
  category?: string;
  featured?: boolean;
  /** Omit in starter/demo content until real assets exist under `public/`. */
  image?: GalleryImage;
};
