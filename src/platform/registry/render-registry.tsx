import type { ReactNode } from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { PageHeroSection } from "@/components/sections/page-hero-section";
import type { PageSectionSchema } from "@/platform/schema/page-schema";
import {
  parseHeroSectionProps,
  parsePageHeroSectionProps,
} from "@/platform/registry/parse-section-props";

export type RenderModuleDefinition = {
  type: string;
  displayName: string;
  category: string;
  description: string;
  render: (section: PageSectionSchema) => ReactNode;
};

function invalidPropsMessage(type: string, sectionId: string): ReactNode {
  return (
    <p
      className="rounded-lg border border-dashed border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground"
      role="status"
    >
      Invalid props for section type &quot;{type}&quot; (id: {sectionId}). Check
      schema props against the registry contract.
    </p>
  );
}

const heroModule: RenderModuleDefinition = {
  type: "hero",
  displayName: "Hero band",
  category: "Sections",
  description: "Full-width homepage-style hero using Core HeroSection.",
  render(section) {
    const props = parseHeroSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return <HeroSection {...props} />;
  },
};

const pageHeroModule: RenderModuleDefinition = {
  type: "page-hero",
  displayName: "Page hero",
  category: "Sections",
  description: "Inner-page header using Core PageHeroSection.",
  render(section) {
    const props = parsePageHeroSectionProps(section.props);
    if (!props) {
      return invalidPropsMessage(section.type, section.id);
    }
    return <PageHeroSection {...props} />;
  },
};

const RENDER_MODULES: readonly RenderModuleDefinition[] = [
  heroModule,
  pageHeroModule,
];

const registryByType = new Map(
  RENDER_MODULES.map((module) => [module.type, module]),
);

export function getRenderModule(
  type: string,
): RenderModuleDefinition | undefined {
  return registryByType.get(type);
}

export function listRenderModules(): readonly RenderModuleDefinition[] {
  return RENDER_MODULES;
}
