export type Service = {
  slug: string;
  title: string;
  description: string;
  /** Long-form body for `/services/[slug]` detail section. */
  detailBody?: string;
};
