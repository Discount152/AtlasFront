import { createSectionDefault } from "@/platform/schema/defaults/create-section-defaults";
import type { PageSchemaDefault } from "@/platform/schema/defaults/page-schema-default";
import { PAGE_SCHEMA_DEFAULTS } from "@/platform/schema/defaults/page-schema-defaults";
import type { PageSchema } from "@/platform/schema/page-schema";

const defaultsById = new Map(
  PAGE_SCHEMA_DEFAULTS.map((entry) => [entry.id, entry]),
);

export function listPageSchemaDefaults(): readonly PageSchemaDefault[] {
  return PAGE_SCHEMA_DEFAULTS;
}

export function getPageSchemaDefault(id: string): PageSchemaDefault | undefined {
  return defaultsById.get(id);
}

/** Default page rendered on `/platform/schema-demo` (Sprint 115). */
export const SCHEMA_DEMO_DEFAULT_ID = "basic-business-home";

const FALLBACK_DEMO_SECTION = createSectionDefault({
  id: "unknown-fallback-demo",
  type: "future-module-not-registered",
  presentation: { spacing: "compact", tone: "default" },
  props: {},
});

/**
 * Demo render page: primary default plus one unsupported section for fallback UI.
 * Not a wizard selection — static dev scaffold only.
 */
export function getSchemaDemoRenderPage(): PageSchema {
  const entry = getPageSchemaDefault(SCHEMA_DEMO_DEFAULT_ID);
  if (!entry) {
    throw new Error(`Missing schema default: ${SCHEMA_DEMO_DEFAULT_ID}`);
  }
  return {
    ...entry.page,
    sections: [...entry.page.sections, FALLBACK_DEMO_SECTION],
  };
}
