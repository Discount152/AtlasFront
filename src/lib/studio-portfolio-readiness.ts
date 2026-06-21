import { mediaHeroNoImageIsConfigured } from "../lib/media-hero-readiness";
import { hasEditorialMediaMosaicContent } from "../lib/editorial-media-mosaic-readiness";
import type {
  StudioPortfolioEditorialWorkSection,
  StudioPortfolioMediaHeroSection,
} from "../components/recipes/homepage/studio-portfolio-homepage.types";

export function hasMediaHeroSection(
  section: StudioPortfolioMediaHeroSection | undefined,
): section is StudioPortfolioMediaHeroSection {
  return Boolean(
    section &&
      section.title.trim() &&
      section.description.trim() &&
      mediaHeroNoImageIsConfigured(section.noImage),
  );
}

export function hasEditorialWorkSection(
  section: StudioPortfolioEditorialWorkSection | undefined,
): section is StudioPortfolioEditorialWorkSection {
  if (!section) {
    return false;
  }

  return hasEditorialMediaMosaicContent(section.dominant, section.supporting);
}

export function shouldRenderTextHeroCtaBand(
  usesMediaHero: boolean,
  hasPrimaryCta: boolean,
  hasSecondaryCta: boolean,
): boolean {
  if (usesMediaHero) {
    return false;
  }

  return hasPrimaryCta || hasSecondaryCta;
}
