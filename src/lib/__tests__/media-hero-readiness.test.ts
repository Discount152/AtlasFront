import { describe, expect, it } from "vitest";
import {
  mediaHeroHasImage,
  mediaHeroNoImageIsConfigured,
} from "../media-hero-readiness";

describe("media-hero-readiness", () => {
  it("detects image-present state when src and alt are supplied", () => {
    expect(
      mediaHeroHasImage({
        src: "/hero.jpg",
        alt: "Studio mural in progress",
      }),
    ).toBe(true);
  });

  it("falls back to no-image when image fields are incomplete", () => {
    expect(
      mediaHeroHasImage({
        src: "/hero.jpg",
        alt: "   ",
      }),
    ).toBe(false);
    expect(mediaHeroHasImage(undefined)).toBe(false);
  });

  it("requires owner-ready no-image guidance", () => {
    expect(
      mediaHeroNoImageIsConfigured({
        label: "Hero work slot",
        prompt: "Add a dominant studio image",
      }),
    ).toBe(true);
    expect(
      mediaHeroNoImageIsConfigured({
        label: "   ",
      }),
    ).toBe(false);
  });
});
