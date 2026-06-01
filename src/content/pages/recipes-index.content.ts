export type RecipeIndexEntry = {
  id: string;
  label: string;
  description: string;
  bestFor: string;
  homepageEmphasis: string;
  previewHref: string;
  adoptionNote: string;
};

export const recipesIndexContent = {
  eyebrow: "Framework reference",
  title: "Homepage Recipe Previews",
  intro:
    "Browse the six manual homepage recipes available for AtlasFront client forks. Each preview route shows generic starter copy — inspect layouts, compare rhythms, then adopt one recipe manually in your fork.",
  manualNote:
    "Recipes are manual today. Client forks import a recipe component and content file into src/app/page.tsx — there is no config-selected recipe switching, registry, or runtime switcher.",
  configNote:
    "Config-selected recipe switching is not implemented. This index is a signpost for discovery and comparison, not a control panel.",
  frameworkNote:
    "The upstream / homepage remains the AtlasFront framework/reference homepage. Recipe previews do not replace it.",
  comparisonTitle: "Quick comparison",
  comparisonSummary:
    "Choose by homepage rhythm: serviceBusiness leads with services and process; studioPortfolio is gallery-forward; localBusiness emphasizes location, hours, and visit; productBrand highlights featured products and categories; landingPage focuses on a single offer; personalBrand centers the individual and their work.",
  guidanceTitle: "Adoption and validation docs",
  guidanceDocs: [
    {
      path: "docs/homepage-recipe-adoption-guide.md",
      label: "Homepage recipe adoption guide — choose a recipe and adopt manually",
    },
    {
      path: "docs/recipe-content-contract-audit.md",
      label: "Recipe content contract audit — required keys and optional slots",
    },
    {
      path: "docs/recipe-validation-strategy.md",
      label: "Recipe validation strategy — manual TypeScript, preview, and local QA",
    },
  ],
  recipes: [
    {
      id: "serviceBusiness",
      label: "Service Business",
      description:
        "Service-led homepage rhythm with trust cards, services preview, process, testimonials, and contact CTA.",
      bestFor:
        "Local/service businesses — detailers, trades, salons, consultants, studios, coaching, small agencies.",
      homepageEmphasis: "Services, process, and trust before contact.",
      previewHref: "/recipes/service-business",
      adoptionNote:
        "Import ServiceBusinessHomepage and service-business-home.content.ts into your fork homepage.",
    },
    {
      id: "studioPortfolio",
      label: "Studio Portfolio",
      description:
        "Gallery-forward homepage rhythm showcasing visual work, studio story, and selected projects.",
      bestFor:
        "Visual and portfolio-led studios — photographers, designers, tattoo artists, creative agencies.",
      homepageEmphasis: "Gallery and featured work before services or contact.",
      previewHref: "/recipes/studio-portfolio",
      adoptionNote:
        "Import StudioPortfolioHomepage and studio-portfolio-home.content.ts into your fork homepage.",
    },
    {
      id: "localBusiness",
      label: "Local Business",
      description:
        "Location and contact-forward rhythm with hours, visit details, services, and local trust signals.",
      bestFor:
        "Brick-and-mortar and neighborhood businesses — shops, cafes, salons, clinics, repair services.",
      homepageEmphasis: "Location, hours, and visit before deep service detail.",
      previewHref: "/recipes/local-business",
      adoptionNote:
        "Import LocalBusinessHomepage and local-business-home.content.ts into your fork homepage.",
    },
    {
      id: "productBrand",
      label: "Product Brand",
      description:
        "Product and catalog-forward rhythm with featured products, categories, and brand story.",
      bestFor:
        "Product-led brands — makers, boutiques, specialty retailers (not ecommerce — no cart or checkout).",
      homepageEmphasis: "Featured products and categories before brand story.",
      previewHref: "/recipes/product-brand",
      adoptionNote:
        "Import ProductBrandHomepage and product-brand-home.content.ts into your fork homepage.",
    },
    {
      id: "landingPage",
      label: "Landing Page",
      description:
        "Single-offer conversion rhythm with focused hero, benefits, social proof, and one primary CTA.",
      bestFor:
        "Campaigns, launches, and lead-generation pages (not marketing automation or funnel tooling).",
      homepageEmphasis: "One offer and conversion path — minimal navigation distraction.",
      previewHref: "/recipes/landing-page",
      adoptionNote:
        "Import LandingPageHomepage and landing-page-home.content.ts into your fork homepage.",
    },
    {
      id: "personalBrand",
      label: "Personal Brand",
      description:
        "Individual-led homepage rhythm centered on the person, their work, and direct connection.",
      bestFor:
        "Consultants, coaches, creators, freelancers (not blog, newsletter, course, or booking systems).",
      homepageEmphasis: "The individual and their expertise before generic service lists.",
      previewHref: "/recipes/personal-brand",
      adoptionNote:
        "Import PersonalBrandHomepage and personal-brand-home.content.ts into your fork homepage.",
    },
  ] satisfies RecipeIndexEntry[],
} as const;
