import { EditorDraftWorkspace } from "@/platform/editor/editing/editor-draft-workspace";
import { EditorLayoutTree } from "@/platform/editor/layout-tree/editor-layout-tree";
import { getEditorLayoutTree } from "@/platform/editor/layout-tree/get-editor-layout-tree";
import type { EditorShellPagePreviewResult } from "@/platform/editor/editor-shell-page-preview";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export const EDITOR_SHELL_PATH = "/platform/editor";

export type ReadOnlyEditorShellProps = {
  preview: EditorShellPagePreviewResult;
};

/**
 * Editor shell — top bar and left layout tree (server); center preview and right
 * panel use an isolated client draft workspace when hero editing is scaffolded.
 * No save, publish, DnD, auth, or persistence.
 * Section focus is URL-only (<code>?section=</code>).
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
  const draftWorkspaceKey = `${page.id}-${selectedSectionId ?? "none"}`;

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

        <EditorDraftWorkspace
          key={draftWorkspaceKey}
          site={site}
          initialPage={page}
          selectedPageId={selectedPageId}
          invalidPageMessage={invalidPageMessage}
          sectionSelection={sectionSelection}
          selectedSectionId={selectedSectionId}
        />
      </div>
    </div>
  );
}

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
            Local hero/page-hero draft scaffold · No save or publish · No accounts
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
