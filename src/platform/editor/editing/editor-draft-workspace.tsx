"use client";

import { useCallback, useState } from "react";
import { EditableHeroSectionPanel } from "@/platform/builder/editable-panel/editable-hero-section-panel";
import { EditablePageHeroSectionPanel } from "@/platform/builder/editable-panel/editable-page-hero-section-panel";
import {
  EDITABLE_DRAFT_RESET_NOTICE,
  EDITABLE_HERO_PANEL_NOTICE,
  EDITABLE_NON_EDITABLE_SECTION_NOTICE,
  EDITABLE_PAGE_HERO_PANEL_NOTICE,
  EDITABLE_PREVIEW_CHROME_DESCRIPTION,
} from "@/platform/builder/editable-panel/editable-panel-copy";
import { BuilderPanelModelSummary } from "@/platform/builder/panel/builder-panel-model-summary";
import { getBuilderPanelModelsForPage } from "@/platform/builder/panel/get-builder-panel-model";
import type { EditableTextPropPath } from "@/platform/editor/editing/update-section-prop-path";
import { updateSectionPropPath } from "@/platform/editor/editing/update-section-prop-path";
import type { EditorSectionSelectionResult } from "@/platform/editor/section-selection/editor-section-selection";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { SchemaPreviewShell } from "@/platform/rendering/schema-preview-shell";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export type EditorDraftWorkspaceProps = {
  site: SiteSchema;
  initialPage: PageSchema;
  selectedPageId: string;
  invalidPageMessage?: string;
  missingDraftMessage?: string;
  loadedFromDatabase?: boolean;
  editorBasePath?: string;
  sectionSelection: EditorSectionSelectionResult;
  selectedSectionId: string | null;
};

const DEFAULT_EDITOR_BASE_PATH = "/platform/editor";

const EDITABLE_TEXT_SECTION_TYPES = ["hero", "page-hero"] as const;
type EditableTextSectionType = (typeof EDITABLE_TEXT_SECTION_TYPES)[number];

const READ_ONLY_PREVIEW_CHROME_DESCRIPTION =
  "Read-only render from static site seed. Switch pages in the left layout tree — not here. Same registry path as a future published site; not generated routes or saved drafts.";

const PERSISTED_PREVIEW_CHROME_DESCRIPTION =
  "Loaded from your saved draft. Switch pages in the left layout tree. Local hero/page-hero edits are temporary — not saved to database.";

function isEditableTextSectionType(
  sectionType: string,
): sectionType is EditableTextSectionType {
  return EDITABLE_TEXT_SECTION_TYPES.includes(sectionType as EditableTextSectionType);
}

function cloneInitialPage(page: PageSchema): PageSchema {
  return structuredClone(page);
}

function readTextProp(props: Record<string, unknown>, key: string): string {
  const value = props[key];
  return typeof value === "string" ? value : "";
}

function editablePanelNotice(sectionType: EditableTextSectionType): string {
  if (sectionType === "page-hero") {
    return EDITABLE_PAGE_HERO_PANEL_NOTICE;
  }
  return EDITABLE_HERO_PANEL_NOTICE;
}

export function EditorDraftWorkspace({
  site,
  initialPage,
  selectedPageId,
  invalidPageMessage,
  missingDraftMessage,
  loadedFromDatabase,
  editorBasePath = DEFAULT_EDITOR_BASE_PATH,
  sectionSelection,
  selectedSectionId,
}: EditorDraftWorkspaceProps) {
  const [draftPage, setDraftPage] = useState(() => cloneInitialPage(initialPage));

  const isEditableTextSectionSelected =
    sectionSelection.status === "selected" &&
    isEditableTextSectionType(sectionSelection.sectionType) &&
    selectedSectionId !== null;

  const baseChromeDescription = loadedFromDatabase
    ? PERSISTED_PREVIEW_CHROME_DESCRIPTION
    : READ_ONLY_PREVIEW_CHROME_DESCRIPTION;

  const previewChromeDescription = isEditableTextSectionSelected
    ? `${EDITABLE_PREVIEW_CHROME_DESCRIPTION} ${EDITABLE_DRAFT_RESET_NOTICE}`
    : baseChromeDescription;

  const panels = getBuilderPanelModelsForPage(draftPage, { sectionOrder: "layout" });

  const updateTextProp = useCallback(
    (propPath: EditableTextPropPath, value: string) => {
      if (!selectedSectionId) {
        return;
      }
      setDraftPage((current) =>
        updateSectionPropPath(current, selectedSectionId, propPath, value),
      );
    },
    [selectedSectionId],
  );

  const selectedEditableSection =
    isEditableTextSectionSelected && selectedSectionId
      ? draftPage.sections.find(
          (section) =>
            section.id === selectedSectionId &&
            isEditableTextSectionType(section.type),
        )
      : undefined;

  const selectedEditableSectionType =
    sectionSelection.status === "selected" &&
    isEditableTextSectionType(sectionSelection.sectionType)
      ? sectionSelection.sectionType
      : null;

  return (
    <>
      <div className="min-w-0 flex-1 border-b border-border xl:border-b-0 xl:border-r">
        <SchemaPreviewShell
          site={site}
          selectedPage={draftPage}
          selectedPageId={selectedPageId}
          invalidPageMessage={invalidPageMessage ?? missingDraftMessage}
          pageNavBasePath={editorBasePath}
          showPageNav={false}
          chromeLabel="Editor preview"
          chromeDescription={previewChromeDescription}
        >
          {missingDraftMessage ? (
            <p
              className="rounded-md border border-dashed border-border bg-surface-muted/40 px-4 py-6 text-sm text-muted-foreground"
              role="status"
            >
              {missingDraftMessage}
            </p>
          ) : (
            <SchemaPageRenderer
              page={draftPage}
              selectedSectionId={selectedSectionId}
            />
          )}
        </SchemaPreviewShell>
      </div>

      <aside
        className="w-full shrink-0 bg-surface-muted/30 lg:w-[min(100%,22rem)] xl:w-80"
        aria-label="Builder panel area"
      >
        <div className="sticky top-0 max-h-[70vh] overflow-y-auto p-4">
          <EditorDraftSelectedSectionContext sectionSelection={sectionSelection} />

          <section
            className="space-y-4"
            aria-labelledby="editor-draft-panel-heading"
          >
            <header className="space-y-1">
              <h3
                id="editor-draft-panel-heading"
                className="text-sm font-semibold text-foreground"
              >
                Builder panel area
              </h3>
              <p className="text-xs text-muted-foreground">
                {isEditableTextSectionSelected
                  ? "Selected hero or page intro uses editable scaffold; other sections remain read-only summaries in layout order."
                  : "Read-only builder panel models in layout zone → container → section order. No save, drag-and-drop, or persistence."}
              </p>
            </header>

            <div className="space-y-3">
              {panels.map((resolved) => {
                const sectionId = resolved.sectionId;
                const isSelectedEditableSlot =
                  isEditableTextSectionSelected &&
                  selectedSectionId === sectionId &&
                  selectedEditableSection &&
                  selectedEditableSectionType;

                if (isSelectedEditableSlot && selectedEditableSectionType === "hero") {
                  return (
                    <EditableHeroSectionPanel
                      key={sectionId}
                      sectionId={sectionId}
                      eyebrow={readTextProp(selectedEditableSection.props, "eyebrow")}
                      title={readTextProp(selectedEditableSection.props, "title")}
                      description={readTextProp(
                        selectedEditableSection.props,
                        "description",
                      )}
                      onEyebrowChange={(value) =>
                        updateTextProp("props.eyebrow", value)
                      }
                      onTitleChange={(value) => updateTextProp("props.title", value)}
                      onDescriptionChange={(value) =>
                        updateTextProp("props.description", value)
                      }
                    />
                  );
                }

                if (
                  isSelectedEditableSlot &&
                  selectedEditableSectionType === "page-hero"
                ) {
                  return (
                    <EditablePageHeroSectionPanel
                      key={sectionId}
                      sectionId={sectionId}
                      eyebrow={readTextProp(selectedEditableSection.props, "eyebrow")}
                      title={readTextProp(selectedEditableSection.props, "title")}
                      description={readTextProp(
                        selectedEditableSection.props,
                        "description",
                      )}
                      onEyebrowChange={(value) =>
                        updateTextProp("props.eyebrow", value)
                      }
                      onTitleChange={(value) => updateTextProp("props.title", value)}
                      onDescriptionChange={(value) =>
                        updateTextProp("props.description", value)
                      }
                    />
                  );
                }

                return (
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
                );
              })}
            </div>
          </section>
        </div>
      </aside>
    </>
  );
}

type EditorDraftSelectedSectionContextProps = {
  sectionSelection: EditorSectionSelectionResult;
};

function EditorDraftSelectedSectionContext({
  sectionSelection,
}: EditorDraftSelectedSectionContextProps) {
  if (sectionSelection.status === "none") {
    return (
      <p
        className="mb-4 rounded-md border border-dashed border-border bg-surface-muted/40 px-3 py-2 text-[10px] text-muted-foreground"
        role="status"
      >
        No section selected. Use layout tree section links with{" "}
        <code className="text-foreground">?section=</code>.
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

  const editNotice = isEditableTextSectionType(sectionSelection.sectionType)
    ? editablePanelNotice(sectionSelection.sectionType)
    : EDITABLE_NON_EDITABLE_SECTION_NOTICE;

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
        Selected section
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
      <p className="mt-2 text-[10px] text-muted-foreground">{editNotice}</p>
    </div>
  );
}
