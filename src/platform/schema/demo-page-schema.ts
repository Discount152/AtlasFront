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
      props: {
        eyebrow: "Platform scaffold",
        title: "Rendered from PageSchema",
        description:
          "This hero is driven by structured schema data and the render registry — not a hand-authored page composition.",
      },
    },
    {
      id: "page-hero-001",
      type: "page-hero",
      props: {
        eyebrow: "Second registry entry",
        title: "PageHeroSection via schema",
        description:
          "Proves multiple section types can register against existing Core section components.",
      },
    },
    {
      id: "unknown-001",
      type: "future-module-not-registered",
      props: {},
    },
  ],
};
