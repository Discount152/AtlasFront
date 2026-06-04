import type { HeroSectionProps } from "@/components/sections/hero-section";
import type { PageHeroSectionProps } from "@/components/sections/page-hero-section";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

export function parseHeroSectionProps(
  props: Record<string, unknown>,
): HeroSectionProps | null {
  if (!isNonEmptyString(props.title) || !isNonEmptyString(props.description)) {
    return null;
  }
  return {
    eyebrow: optionalString(props.eyebrow),
    title: props.title.trim(),
    description: props.description.trim(),
  };
}

export function parsePageHeroSectionProps(
  props: Record<string, unknown>,
): PageHeroSectionProps | null {
  if (!isNonEmptyString(props.title) || !isNonEmptyString(props.description)) {
    return null;
  }
  return {
    eyebrow: optionalString(props.eyebrow),
    title: props.title.trim(),
    description: props.description.trim(),
  };
}
