import { describe, expect, it } from "vitest";
import {
  editorialWorkItemHasImage,
  editorialWorkItemHasNoImageGuidance,
  hasEditorialMediaMosaicContent,
} from "../editorial-media-mosaic-readiness";

describe("editorial-media-mosaic-readiness", () => {
  it("detects when a work item has a complete image", () => {
    expect(
      editorialWorkItemHasImage({
        src: "/work.jpg",
        alt: "Studio process detail",
      }),
    ).toBe(true);
    expect(
      editorialWorkItemHasImage({
        src: "  ",
        alt: "Missing source",
      }),
    ).toBe(false);
  });

  it("requires no-image guidance on every mosaic item", () => {
    expect(
      editorialWorkItemHasNoImageGuidance({
        noImage: { label: "Primary work slot" },
      }),
    ).toBe(true);
    expect(
      editorialWorkItemHasNoImageGuidance({
        noImage: { label: "   " },
      }),
    ).toBe(false);
  });

  it("accepts mosaic content when dominant and supporting slots are configured", () => {
    const dominant = {
      noImage: { label: "Primary work slot" },
    };
    const supporting = [
      { noImage: { label: "Supporting work slot" } },
      { noImage: { label: "Supporting work slot" } },
    ];

    expect(hasEditorialMediaMosaicContent(dominant, supporting)).toBe(true);
  });

  it("rejects mosaic content when a supporting slot lacks guidance", () => {
    const dominant = {
      noImage: { label: "Primary work slot" },
    };
    const supporting = [{ noImage: { label: "   " } }];

    expect(hasEditorialMediaMosaicContent(dominant, supporting)).toBe(false);
  });
});
