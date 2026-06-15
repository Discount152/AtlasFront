import { describe, expect, it } from "vitest";
import {
  getVisualPresetMetadata,
  isVisualPresetName,
  listActiveVisualPresets,
  visualPresetRootProps,
  visualPresetSelector,
} from "../visual-presets";

describe("visual-presets", () => {
  it("recognizes configured preset names", () => {
    expect(isVisualPresetName("daymarkProductMarketing")).toBe(true);
    expect(isVisualPresetName("not-a-preset")).toBe(false);
  });

  it("returns metadata for daymarkProductMarketing as active", () => {
    const preset = getVisualPresetMetadata("daymarkProductMarketing");
    expect(preset?.status).toBe("active");
    expect(preset?.label).toMatch(/Daymark Product Marketing/i);
  });

  it("lists active presets including daymarkProductMarketing", () => {
    const active = listActiveVisualPresets();
    expect(active.some((preset) => preset.name === "daymarkProductMarketing")).toBe(
      true,
    );
  });

  it("builds layout root props and CSS selector helpers", () => {
    expect(visualPresetRootProps("daymarkProductMarketing")).toEqual({
      "data-visual-preset": "daymarkProductMarketing",
    });
    expect(visualPresetSelector("daymarkProductMarketing")).toBe(
      '[data-visual-preset="daymarkProductMarketing"]',
    );
  });
});
