export type EditorialMediaMosaicWorkImage = {
  src: string;
  alt: string;
};

export type EditorialMediaMosaicWorkNoImage = {
  label: string;
  prompt?: string;
  metadataPrompt?: string;
};

export type EditorialMediaMosaicWorkItem = {
  titlePrompt?: string;
  caption?: string;
  metadata?: string;
  href?: string;
  image?: EditorialMediaMosaicWorkImage;
  noImage: EditorialMediaMosaicWorkNoImage;
};

export type EditorialMediaMosaicProps = {
  title?: string;
  description?: string;
  dominant: EditorialMediaMosaicWorkItem;
  supporting: readonly EditorialMediaMosaicWorkItem[];
  className?: string;
};
