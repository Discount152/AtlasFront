import type { PageSchema } from "@/platform/schema/page-schema";

/** Example page for `/platform/schema-demo` — not customer-facing product output. */
export const schemaDemoPage: PageSchema = {
  id: "schema-demo-home",
  title: "Schema render demo",
  slug: "platform/schema-demo",
  sections: [
    {
      id: "hero-001",
      type: "hero",
      variant: "elevated-band",
      presentation: { spacing: "spacious", tone: "accent" },
      props: {
        eyebrow: "Platform scaffold — Sprint 113",
        title: "Multi-section schema rendering",
        description:
          "This page is composed from PageSchema sections rendered through the registry. Static marketing routes and recipes are unchanged.",
      },
    },
    {
      id: "faq-preview-001",
      type: "faq-preview",
      presentation: { spacing: "normal", tone: "muted" },
      props: {
        title: "Common questions",
        description: "Feature-owned FAQ preview rendered from schema props.",
        items: [
          {
            question: "Is this the visual builder?",
            answer:
              "No. This route proves schema → registry → existing components only. No editor, drag-and-drop, or persistence.",
          },
          {
            question: "Can invalid schema data fail silently?",
            answer:
              "No. Invalid props and unknown section types show honest fallback UI in this dev scaffold.",
          },
        ],
        viewAllHref: "/faq",
        viewAllLabel: "View all FAQs",
      },
    },
    {
      id: "testimonials-preview-001",
      type: "testimonials-preview",
      presentation: { spacing: "normal", tone: "default" },
      props: {
        title: "What teams say",
        description: "Testimonials preview using shared TestimonialsGrid.",
        idPrefix: "schema-demo",
        items: [
          {
            quote:
              "Registry rendering lets us reuse the same Core and feature components without hand-authoring every page file.",
            attribution: "Framework demo quote",
          },
          {
            quote:
              "Presentation metadata adds lightweight spacing and tone wrappers without a layout engine.",
            attribution: "Platform scaffold quote",
          },
        ],
      },
    },
    {
      id: "marketing-cta-001",
      type: "marketing-cta",
      variant: "stack",
      presentation: { spacing: "compact", tone: "muted" },
      props: {
        title: "Explore the static framework",
        body: "Marketing routes, recipes, and contact 501 behavior remain the framework-era baseline alongside this scaffold.",
        ctaHref: "/",
        ctaLabel: "Starter home",
        secondaryCtaHref: "/recipes",
        secondaryCtaLabel: "Recipe previews",
      },
    },
    {
      id: "unknown-001",
      type: "future-module-not-registered",
      presentation: { spacing: "compact", tone: "default" },
      props: {},
    },
  ],
};
