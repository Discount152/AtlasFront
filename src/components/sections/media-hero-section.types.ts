export type MediaHeroImage = {
  src: string;
  alt: string;
};

export type MediaHeroNoImageState = {
  label: string;
  prompt?: string;
  caption?: string;
};

export type MediaHeroCta = {
  label: string;
  href: string;
};

export type MediaHeroSectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta?: MediaHeroCta;
  secondaryCta?: MediaHeroCta;
  image?: MediaHeroImage;
  noImage: MediaHeroNoImageState;
  className?: string;
};
