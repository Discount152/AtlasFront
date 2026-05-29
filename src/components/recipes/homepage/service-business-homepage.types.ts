export type ServiceBusinessValueProp = {
  title: string;
  body: string;
};

export type ServiceBusinessServicePreviewItem = {
  title: string;
  description: string;
  href: string;
};

export type ServiceBusinessProcessStep = {
  title: string;
  body: string;
};

export type ServiceBusinessTestimonialPreviewItem = {
  quote: string;
  attribution: string;
};

export type ServiceBusinessHomeContent = {
  hero: {
    eyebrow?: string;
    title: string;
    subtitle: string;
    primaryCta?: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
  };
  valueProps: {
    title: string;
    items: readonly ServiceBusinessValueProp[];
  };
  servicesPreview: {
    title: string;
    description?: string;
    viewAllHref: string;
    viewAllLabel: string;
    items: readonly ServiceBusinessServicePreviewItem[];
  };
  process: {
    title: string;
    description?: string;
    steps: readonly ServiceBusinessProcessStep[];
  };
  testimonialsPreview: {
    title: string;
    description?: string;
    items: readonly ServiceBusinessTestimonialPreviewItem[];
  };
  cta: {
    title: string;
    body: string;
    ctaHref: string;
    ctaLabel: string;
    secondaryCtaHref?: string;
    secondaryCtaLabel?: string;
  };
};

export type ServiceBusinessHomepageProps = {
  content: ServiceBusinessHomeContent;
  className?: string;
};
