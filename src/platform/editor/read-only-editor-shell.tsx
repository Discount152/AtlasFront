import { BuilderPagePanelModels } from "@/platform/builder/panel/builder-page-panel-models";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { SchemaPreviewShell } from "@/platform/rendering/schema-preview-shell";
import type { EditorShellPagePreviewResult } from "@/platform/editor/editor-shell-page-preview";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export const EDITOR_SHELL_PATH = "/platform/editor";

export type ReadOnlyEditorShellProps = {
  preview: EditorShellPagePreviewResult;
};

/**
 * Read-only editor shell — top bar, center preview, right panel.
 * Not the visual editor; no save, publish, DnD, auth, or persistence.
 */
export function ReadOnlyEditorShell({ preview }: ReadOnlyEditorShellProps) {
  const { site, page, selectedPageId, invalidPageMessage } = preview;

  return (
    <div
      className="flex min-h-[70vh] flex-col border border-border bg-background"
      data-editor-shell="read-only"
    >
      <EditorShellTopBar site={site} page={page} />

      <div className="flex flex-1 flex-col lg:flex-row">
        <div className="min-w-0 flex-1 border-b border-border lg:border-b-0 lg:border-r">
          <SchemaPreviewShell
            site={site}
            selectedPage={page}
            selectedPageId={selectedPageId}
            invalidPageMessage={invalidPageMessage}
            pageNavBasePath={EDITOR_SHELL_PATH}
            chromeLabel="Editor preview"
            chromeDescription="Read-only render from static site seed. Same registry path as a future published site — not generated routes or saved drafts."
          >
            <SchemaPageRenderer page={page} />
          </SchemaPreviewShell>
        </div>

        <aside
          className="w-full shrink-0 bg-surface-muted/30 lg:w-[min(100%,22rem)] xl:w-80"
          aria-label="Builder panel area"
        >
          <div className="sticky top-0 max-h-[70vh] overflow-y-auto p-4">
            <BuilderPagePanelModels page={page} pageTitle={page.title} />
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
