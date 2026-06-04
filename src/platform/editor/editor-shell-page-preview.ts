import { getSchemaDemoRenderSite } from "@/platform/schema/defaults/get-site-schema-default";
import { getSitePageById } from "@/platform/schema/defaults/site-page-collection";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export type EditorShellPagePreviewResolution =
  | "home"
  | "selected"
  | "invalid-fallback-home";

export type EditorShellPagePreviewResult = {
  page: PageSchema;
  site: SiteSchema;
  selectedPageId: string;
  requestedPageId: string | null;
  resolution: EditorShellPagePreviewResolution;
  invalidPageMessage?: string;
};

/**
 * Resolves page preview for `/platform/editor` — static seed only, no fallback demo section.
 */
export function resolveEditorShellPagePreview(
  pageId?: string | null,
): EditorShellPagePreviewResult {
  const { site, homePage } = getSchemaDemoRenderSite();
  const requested = pageId?.trim() || null;

  if (!requested) {
    return {
      page: homePage,
      site,
      selectedPageId: homePage.id,
      requestedPageId: null,
      resolution: "home",
    };
  }

  const selected = getSitePageById(site, requested);
  if (selected) {
    return {
      page: selected,
      site,
      selectedPageId: selected.id,
      requestedPageId: requested,
      resolution: "selected",
    };
  }

  return {
    page: homePage,
    site,
    selectedPageId: homePage.id,
    requestedPageId: requested,
    resolution: "invalid-fallback-home",
    invalidPageMessage: `Unknown page id "${requested}". Showing the site home page (${homePage.id}).`,
  };
}
