import { Container } from "@/components/layout/container";
import { getRenderModule } from "@/platform/registry/render-registry";
import { SchemaSectionShell } from "@/platform/rendering/schema-section-shell";
import { UnsupportedSection } from "@/platform/rendering/unsupported-section";
import type { PageSchema } from "@/platform/schema/page-schema";

export type SchemaPageRendererProps = {
  page: PageSchema;
};

/**
 * Renders a PageSchema through the platform render registry.
 * Editor and published routes will reuse this path later — not implemented in Sprint 112+.
 */
export function SchemaPageRenderer({ page }: SchemaPageRendererProps) {
  return (
    <div className="space-y-0">
      {page.sections.map((section) => {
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
          <SchemaSectionShell
            key={section.id}
            presentation={section.presentation}
          >
            {renderModule.render(section)}
          </SchemaSectionShell>
        );
      })}
    </div>
  );
}
