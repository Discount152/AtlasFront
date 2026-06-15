import {
  visualPresetMetadata,
  visualPresetNames,
  type VisualPresetMetadata,
  type VisualPresetName,
  type VisualPresetStatus,
} from "../config/visual-presets.config";

export const VISUAL_PRESET_DATA_ATTRIBUTE = "data-visual-preset" as const;

export type {
  VisualPresetMetadata,
  VisualPresetName,
  VisualPresetStatus,
};

export { visualPresetMetadata, visualPresetNames };

export function isVisualPresetName(value: string): value is VisualPresetName {
  return (visualPresetNames as readonly string[]).includes(value);
}

export function getVisualPresetMetadata(
  name: VisualPresetName,
): VisualPresetMetadata | undefined {
  return visualPresetMetadata.find((preset) => preset.name === name);
}

export function listVisualPresetsByStatus(
  status: VisualPresetStatus,
): VisualPresetMetadata[] {
  return visualPresetMetadata.filter((preset) => preset.status === status);
}

export function listActiveVisualPresets(): VisualPresetMetadata[] {
  return listVisualPresetsByStatus("active");
}

/** Value for `data-visual-preset` on a layout root (`html` or `body`). */
export function visualPresetAttributeValue(name: VisualPresetName): string {
  return name;
}

/** Props-style object for applying a preset on a React layout root. */
export function visualPresetRootProps(name: VisualPresetName): {
  [VISUAL_PRESET_DATA_ATTRIBUTE]: VisualPresetName;
} {
  return { [VISUAL_PRESET_DATA_ATTRIBUTE]: name };
}

/** CSS attribute selector for preset-scoped variables in stylesheets. */
export function visualPresetSelector(name: VisualPresetName): string {
  return `[${VISUAL_PRESET_DATA_ATTRIBUTE}="${name}"]`;
}
