import type {
  MediaHeroImage,
  MediaHeroNoImageState,
} from "../components/sections/media-hero-section.types";

export function mediaHeroHasImage(image: MediaHeroImage | undefined): boolean {
  return Boolean(image?.src.trim() && image.alt.trim());
}

export function mediaHeroNoImageIsConfigured(
  noImage: MediaHeroNoImageState | undefined,
): boolean {
  return Boolean(noImage?.label.trim());
}
