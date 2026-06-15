export type ProductMarketingCta = {
  label: string;
  href: string;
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
