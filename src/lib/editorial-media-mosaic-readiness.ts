import type {
  EditorialMediaMosaicWorkImage,
  EditorialMediaMosaicWorkItem,
} from "../components/sections/editorial-media-mosaic.types";

export function editorialWorkItemHasImage(
  image: EditorialMediaMosaicWorkImage | undefined,
): boolean {
  return Boolean(image?.src.trim() && image.alt.trim());
}

export function editorialWorkItemHasNoImageGuidance(
  item: EditorialMediaMosaicWorkItem,
): boolean {
  return Boolean(item.noImage.label.trim());
}

export function hasEditorialMediaMosaicContent(
  dominant: EditorialMediaMosaicWorkItem | undefined,
  supporting: readonly EditorialMediaMosaicWorkItem[] | undefined,
): boolean {
  if (!dominant || !editorialWorkItemHasNoImageGuidance(dominant)) {
    return false;
  }

  const supportingItems = supporting ?? [];
  if (supportingItems.length === 0) {
    return true;
  }

  return supportingItems.every(editorialWorkItemHasNoImageGuidance);
}
