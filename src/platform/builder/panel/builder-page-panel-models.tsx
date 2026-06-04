import { BuilderPanelModelSummary } from "@/platform/builder/panel/builder-panel-model-summary";
import { getBuilderPanelModelsForPage } from "@/platform/builder/panel/get-builder-panel-model";
import type { PageSchema } from "@/platform/schema/page-schema";

export type BuilderPagePanelModelsProps = {
  page: PageSchema;
  pageTitle: string;
  /** Read-only highlight for URL-driven section selection — not editable state. */
  selectedSectionId?: string | null;
};

/**
 * Read-only builder panel models for all sections on the selected preview page.
 * Not the visual editor — no inputs, state, or persistence.
 */
export function BuilderPagePanelModels({
  page,
  pageTitle,
  selectedSectionId = null,
}: BuilderPagePanelModelsProps) {
  const panels = getBuilderPanelModelsForPage(page);

  return (
    <section
      className="space-y-4"
      aria-labelledby="builder-page-panel-models-heading"
    >
      <header className="space-y-1">
        <h3
          id="builder-page-panel-models-heading"
          className="text-sm font-semibold text-foreground"
        >
          Read-only builder panel model
        </h3>
        <p className="text-xs text-muted-foreground">
          Derived from builder metadata for each section on &quot;{pageTitle}
          &quot; in flat <code className="rounded bg-surface-muted px-1 font-mono text-[10px]">page.sections[]</code> order
          (not layout container order). Shows future control groupings only —
          no editing, save, drag-and-drop, or persistence.
        </p>
      </header>
      <div className="space-y-3">
        {panels.map((resolved) => (
          <BuilderPanelModelSummary
            key={
              resolved.status === "ok"
                ? resolved.sectionId
                : `missing-${resolved.sectionId}`
            }
            resolved={resolved}
            isSelected={
              selectedSectionId !== null &&
              resolved.sectionId === selectedSectionId
            }
          />
        ))}
      </div>
    </section>
  );
}
