import { Container } from "@/components/layout/container";
import { getRenderModule } from "@/platform/registry/render-registry";
import { UnsupportedSection } from "@/platform/rendering/unsupported-section";
import type { PageSchema } from "@/platform/schema/page-schema";

export type SchemaPageRendererProps = {
  page: PageSchema;
};

/**
 * Renders a PageSchema through the platform render registry.
 * Editor and published routes will reuse this path later — not implemented in Sprint 112.
 */
export function SchemaPageRenderer({ page }: SchemaPageRendererProps) {
  return (
    <div className="space-y-0">
      {page.sections.map((section) => {
        const renderModule = getRenderModule(section.type);
        if (!renderModule) {
          return (
            <Container key={section.id} className="py-6">
              <UnsupportedSection sectionId={section.id} type={section.type} />
            </Container>
          );
        }
        return <div key={section.id}>{renderModule.render(section)}</div>;
      })}
    </div>
  );
}
