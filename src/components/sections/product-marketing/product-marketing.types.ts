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
  startsLabel: string;
  useTemplate: ProductMarketingCta;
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
  previewKicker: string;
  previewTitle: string;
  previewText: string;
  previewNote: string;
  statusLabel: string;
};

export type HostingHandoffFile = {
  name: string;
  description: string;
};

export type AudienceExampleItem = {
  id: string;
  title: string;
  description: string;
};

export type ProductMarketingNavItem = {
  title: string;
  description: string;
  href?: string;
  comingSoon?: boolean;
};

export type ProductMarketingNavFooter = {
  label: string;
  href: string;
};

export type ProductMarketingNavPanelLayout = "products" | "solutions" | "resources";

/** Attached full-bleed panels (default) vs detached content-sized popovers. */
export type ProductMarketingNavMegaMenuVariant =
  | "attached-full-bleed"
  | "detached-popover";

/** Header chrome for product-marketing surfaces. */
export type ProductMarketingHeaderAppearance =
  | "default"
  | "detached-transparent";

export type ProductMarketingNavGroup = {
  id: string;
  label: string;
  columnHeader: string;
  layout: ProductMarketingNavPanelLayout;
  items: readonly ProductMarketingNavItem[];
  footer?: ProductMarketingNavFooter;
};
