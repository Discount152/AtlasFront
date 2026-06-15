export type ProductMarketingCtaIcon = "arrow-right" | "menu-lines";

export type ProductMarketingCta = {
  label: string;
  href: string;
  icon?: ProductMarketingCtaIcon;
};

export type ProductMarketingSectionHead = {
  kicker?: string;
  title: string;
  description?: string;
};

export type TemplateShowcaseItem = {
  id: string;
  title: string;
  description: string;
};

export type TemplateStartingPointItem = {
  id: string;
  title: string;
  description: string;
  bestFor: string;
  startsWith: readonly string[];
  reassurance?: string;
  primaryCta: ProductMarketingCta;
};

export type GuidedCreationFlowStep = {
  id: string;
  stepLabel: string;
  title: string;
  description: string;
  previewTitle: string;
  previewText: string;
  previewNote: string;
  statusLabel: string;
};

export type HostingHandoffFile = {
  name: string;
  description: string;
};
