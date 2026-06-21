import { describe, expect, it } from "vitest";
import {
  hasEditorialWorkSection,
  hasMediaHeroSection,
  shouldRenderTextHeroCtaBand,
} from "../studio-portfolio-readiness";

describe("studio-portfolio-readiness", () => {
  it("opts into media hero when media-led content is configured", () => {
    expect(
      hasMediaHeroSection({
        title: "Lead with work",
        description: "Image-led first viewport",
        noImage: { label: "Hero work slot" },
      }),
    ).toBe(true);
  });

  it("keeps text hero CTA band for legacy hero content", () => {
    expect(
      shouldRenderTextHeroCtaBand(false, true, false),
    ).toBe(true);
  });

  it("suppresses duplicate CTA band when media hero is active", () => {
    expect(
      shouldRenderTextHeroCtaBand(true, true, true),
    ).toBe(false);
  });

  it("opts into editorial mosaic when dominant and supporting slots are ready", () => {
    expect(
      hasEditorialWorkSection({
        title: "Featured work",
        dominant: {
          noImage: { label: "Primary work slot" },
        },
        supporting: [
          { noImage: { label: "Supporting work slot" } },
          { noImage: { label: "Supporting work slot" } },
        ],
      }),
    ).toBe(true);
  });
});
