import { Container } from "@/components/layout/container";
import { getRenderModule } from "@/platform/registry/render-registry";
import {
  getPageLayoutZones,
  getSectionsForContainer,
} from "@/platform/schema/layout-helpers";
import { SchemaSectionShell } from "@/platform/rendering/schema-section-shell";
import { UnsupportedSection } from "@/platform/rendering/unsupported-section";
import type { PageSchema, PageSectionSchema } from "@/platform/schema/page-schema";

export type SchemaPageRendererProps = {
  page: PageSchema;
};

function renderSection(section: PageSectionSchema) {
  const renderModule = getRenderModule(section.type);
  if (!renderModule) {
    return (
      <SchemaSectionShell
        key={section.id}
        presentation={section.presentation}
      >
        <Container className="py-6">
          <UnsupportedSection sectionId={section.id} type={section.type} />
        </Container>
      </SchemaSectionShell>
    );
  }
  return (
    <SchemaSectionShell key={section.id} presentation={section.presentation}>
      {renderModule.render(section)}
    </SchemaSectionShell>
  );
}

/**
 * Renders a PageSchema through the platform render registry.
 * Walks layout zones → containers → section ids (or implicit main zone when layout is absent).
 * No layout engine CSS or drag-and-drop — same module output as flat iteration when order matches.
 */
export function SchemaPageRenderer({ page }: SchemaPageRendererProps) {
  const zones = getPageLayoutZones(page);

  return (
    <div className="space-y-0">
      {zones.map((zone) => (
        <div key={zone.id} data-layout-zone={zone.type}>
          {zone.containers.map((container) => (
            <div
              key={container.id}
              data-layout-container={container.type}
            >
              {getSectionsForContainer(page, container).map((section) =>
                renderSection(section),
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
