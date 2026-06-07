import { BuilderPagePanelModels } from "@/platform/builder/panel/builder-page-panel-models";
import { EditorLayoutTree } from "@/platform/editor/layout-tree/editor-layout-tree";
import { getEditorLayoutTree } from "@/platform/editor/layout-tree/get-editor-layout-tree";
import type { EditorShellPagePreviewResult } from "@/platform/editor/editor-shell-page-preview";
import type { EditorSectionSelectionResult } from "@/platform/editor/section-selection/editor-section-selection";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { SchemaPreviewShell } from "@/platform/rendering/schema-preview-shell";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export const EDITOR_SHELL_PATH = "/platform/editor";

export type ReadOnlyEditorShellProps = {
  preview: EditorShellPagePreviewResult;
};

/**
 * Read-only editor shell — top bar, left layout tree, center preview, right panel.
 * Not the visual editor; no save, publish, DnD, auth, or persistence.
 * Section focus is URL-only (<code>?section=</code>) — not editable.
 */
export function ReadOnlyEditorShell({ preview }: ReadOnlyEditorShellProps) {
  const { site, page, selectedPageId, invalidPageMessage, sectionSelection } =
    preview;
  const selectedSectionId =
    sectionSelection.status === "selected"
      ? sectionSelection.sectionId
      : null;
  const layoutTree = getEditorLayoutTree(
    site,
    page,
    selectedPageId,
    EDITOR_SHELL_PATH,
    selectedSectionId,
  );

  return (
    <div
      className="flex min-h-[70vh] flex-col border border-border bg-background"
      data-editor-shell="read-only"
    >
      <EditorShellTopBar site={site} page={page} />

      <div className="flex flex-1 flex-col xl:flex-row">
        <aside
          className="w-full shrink-0 border-b border-border bg-surface-muted/20 xl:w-64 xl:border-b-0 xl:border-r 2xl:w-72"
          aria-label="Layout tree"
        >
          <div className="max-h-[50vh] overflow-y-auto p-4 xl:max-h-[70vh] xl:sticky xl:top-0">
            <EditorLayoutTree tree={layoutTree} />
          </div>
        </aside>

        <div className="min-w-0 flex-1 border-b border-border xl:border-b-0 xl:border-r">
          <SchemaPreviewShell
            site={site}
            selectedPage={page}
            selectedPageId={selectedPageId}
            invalidPageMessage={invalidPageMessage}
            pageNavBasePath={EDITOR_SHELL_PATH}
            showPageNav={false}
            chromeLabel="Editor preview"
            chromeDescription="Read-only render from static site seed. Switch pages in the left layout tree — not here. Same registry path as a future published site; not generated routes or saved drafts."
          >
            <SchemaPageRenderer
              page={page}
              selectedSectionId={selectedSectionId}
            />
          </SchemaPreviewShell>
        </div>

        <aside
          className="w-full shrink-0 bg-surface-muted/30 lg:w-[min(100%,22rem)] xl:w-80"
          aria-label="Builder panel area"
        >
          <div className="sticky top-0 max-h-[70vh] overflow-y-auto p-4">
            <EditorSelectedSectionContext
              sectionSelection={sectionSelection}
            />
            <BuilderPagePanelModels
              page={page}
              pageTitle={page.title}
              sectionOrder="layout"
              selectedSectionId={selectedSectionId}
            />
          </div>
        </aside>
      </div>
    </div>
  );
};

type EditorShellTopBarProps = {
  site: SiteSchema;
  page: PageSchema;
};

type EditorSelectedSectionContextProps = {
  sectionSelection: EditorSectionSelectionResult;
};

function EditorSelectedSectionContext({
  sectionSelection,
}: EditorSelectedSectionContextProps) {
  if (sectionSelection.status === "none") {
    return (
      <p
        className="mb-4 rounded-md border border-dashed border-border bg-surface-muted/40 px-3 py-2 text-[10px] text-muted-foreground"
        role="status"
      >
        No section selected. Use layout tree section links with{" "}
        <code className="text-foreground">?section=</code> — read-only, not
        editable.
      </p>
    );
  }

  if (sectionSelection.status === "invalid") {
    return (
      <p
        className="mb-4 rounded-md border border-primary/30 bg-primary/5 px-3 py-2 text-[10px] text-foreground"
        role="status"
      >
        {sectionSelection.message}
      </p>
    );
  }

  const placement =
    sectionSelection.zoneId && sectionSelection.containerId
      ? `${sectionSelection.zoneId} → ${sectionSelection.containerId}`
      : "not referenced in layout tree";

  return (
    <div
      className="mb-4 rounded-md border border-primary/40 bg-primary/5 px-3 py-2"
      role="status"
      aria-live="polite"
    >
      <p className="text-[10px] font-medium uppercase tracking-wide text-primary">
        Selected section (read-only)
      </p>
      <p className="mt-1 text-xs text-foreground">
        {sectionSelection.label}{" "}
        <span className="font-mono text-muted-foreground">
          ({sectionSelection.sectionType})
        </span>
      </p>
      <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">
        id: {sectionSelection.sectionId} · layout: {placement}
        {sectionSelection.metadataStatus === "missing-metadata"
          ? " · no builder metadata"
          : null}
      </p>
    </div>
  );
}

function EditorShellTopBar({ site, page }: EditorShellTopBarProps) {
  return (
    <header className="border-b border-border bg-surface-muted/50 px-4 py-4 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-primary">
            Atlas editor shell scaffold
          </p>
          <h1 className="text-lg font-semibold text-foreground">
            {site.name} — {page.title}
          </h1>
          <p className="text-xs text-muted-foreground">
            Read-only · Static seed data · No save or publish · No accounts
          </p>
        </div>
        <p
          className="rounded-md border border-dashed border-border bg-background px-3 py-2 text-[10px] text-muted-foreground"
          role="status"
        >
          Not the product editor yet. Developer route excluded from sitemap.
        </p>
      </div>
    </header>
  );
}
