import type { BuilderFieldDefinition } from "@/platform/builder/builder-metadata";

/** Shared presentation controls for all registered section types (Sprint 113 shell). */
export const presentationSectionFields: readonly BuilderFieldDefinition[] = [
  {
    path: "presentation",
    label: "Section appearance",
    type: "group",
    helpText:
      "Spacing and tone wrappers around rendered output. Not visual-preset switching.",
    fields: [
      {
        path: "presentation.spacing",
        label: "Spacing",
        type: "select",
        options: [
          { label: "Compact", value: "compact" },
          { label: "Normal", value: "normal" },
          { label: "Spacious", value: "spacious" },
        ],
        helpText: "Vertical padding around this section on the page.",
      },
      {
        path: "presentation.tone",
        label: "Background tone",
        type: "select",
        options: [
          { label: "Default", value: "default" },
          { label: "Muted band", value: "muted" },
          { label: "Accent band", value: "accent" },
        ],
        helpText: "Surface treatment for the section wrapper.",
      },
    ],
  },
];
