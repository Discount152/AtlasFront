import {
  countPageLayoutContainers,
  countPageLayoutZones,
  getPageLayoutZones,
} from "@/platform/schema/layout-helpers";
import { getPageLayoutSummary } from "@/platform/schema/layout-integrity";
import type { PageSchema } from "@/platform/schema/page-schema";

export type PageLayoutDemoSummaryProps = {
  page: PageSchema;
  pageTitle: string;
};

/** Read-only layout structure + integrity reference — not a layout editor. */
export function PageLayoutDemoSummary({
  page,
  pageTitle,
}: PageLayoutDemoSummaryProps) {
  const summary = getPageLayoutSummary(page);
  const zones = getPageLayoutZones(page);
  const sectionById = new Map(
    page.sections.map((section) => [section.id, section]),
  );

  return (
    <section
      className="rounded-lg border border-border bg-surface-muted/40 px-4 py-3 text-xs"
      aria-labelledby="page-layout-summary-heading"
    >
      <h3
        id="page-layout-summary-heading"
        className="text-sm font-medium text-foreground"
      >
        Page layout structure
      </h3>
      <p className="mt-1 text-muted-foreground">
        &quot;{pageTitle}&quot; —{" "}
        {summary.usesExplicitLayout
          ? "explicit layout zones in schema"
          : "flat sections[] with implicit main zone"}
        . Metadata and read-only wrappers only — no drag-and-drop, editing, or
        layout engine.
      </p>
      <p
        className="mt-2 rounded-md border border-border/80 bg-background px-3 py-2 text-[10px]"
        role="status"
      >
        Integrity:{" "}
        {summary.isHealthy ? (
          <span className="text-foreground">healthy</span>
        ) : (
          <span className="text-primary">
            {summary.issues.length} issue
            {summary.issues.length === 1 ? "" : "s"} (rendering still proceeds)
          </span>
        )}
        {" · "}
        {summary.zoneCount} zone{summary.zoneCount === 1 ? "" : "s"},{" "}
        {summary.containerCount} container
        {summary.containerCount === 1 ? "" : "s"},{" "}
        {page.sections.length} flat section
        {page.sections.length === 1 ? "" : "s"}.
      </p>
      {summary.warnings.length > 0 ? (
        <ul className="mt-2 space-y-1 rounded-md border border-dashed border-primary/40 bg-background px-3 py-2">
          {summary.warnings.map((warning) => (
            <li key={warning} className="text-[10px] text-muted-foreground">
              {warning}
            </li>
          ))}
        </ul>
      ) : null}
      <ul className="mt-3 space-y-2">
        {zones.map((zone) => (
          <li
            key={zone.id}
            className="rounded-md border border-border/80 bg-background px-3 py-2"
          >
            <p className="font-medium text-foreground">
              {zone.label}{" "}
              <span className="font-normal text-muted-foreground">
                ({zone.type})
              </span>
            </p>
            <p className="font-mono text-[10px] text-muted-foreground">
              {zone.id}
              {zone.settings?.maxWidth
                ? ` · maxWidth ${zone.settings.maxWidth}`
                : ""}
              {zone.settings?.spacing
                ? ` · spacing ${zone.settings.spacing}`
                : ""}
            </p>
            <ul className="mt-2 space-y-2 pl-2">
              {zone.containers.map((container) => {
                const resolved = container.sectionIds.map((id) => ({
                  id,
                  found: sectionById.has(id),
                }));
                const missing = resolved.filter((entry) => !entry.found);

                return (
                  <li key={container.id}>
                    <p className="text-foreground">
                      {container.label ?? container.id}{" "}
                      <span className="text-muted-foreground">
                        — {container.type}
                      </span>
                    </p>
                    <p className="font-mono text-[10px] text-muted-foreground">
                      {container.id}
                      {container.settings?.columns
                        ? ` · columns ${container.settings.columns}`
                        : ""}
                      {container.settings?.gap
                        ? ` · gap ${container.settings.gap}`
                        : ""}
                      {container.settings?.stackOnMobile !== undefined
                        ? ` · stackOnMobile ${String(container.settings.stackOnMobile)}`
                        : ""}
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      Section ids ({container.sectionIds.length}):{" "}
                      {container.sectionIds.length > 0
                        ? container.sectionIds.join(", ")
                        : "(none)"}
                    </p>
                    {missing.length > 0 ? (
                      <p className="mt-1 text-[10px] text-primary">
                        Missing from page.sections:{" "}
                        {missing.map((entry) => entry.id).join(", ")}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[10px] text-muted-foreground">
        Renderer uses zone → container → section traversal with{" "}
        <code className="rounded bg-background px-1">data-layout-zone-id</code>{" "}
        and{" "}
        <code className="rounded bg-background px-1">
          data-layout-container-id
        </code>{" "}
        attributes. Builder panel order follows flat{" "}
        <code className="rounded bg-background px-1">page.sections[]</code>, not
        layout container order.
      </p>
      <p className="mt-1 text-[10px] text-muted-foreground">
        Totals (resolved): {countPageLayoutZones(page)} zone
        {countPageLayoutZones(page) === 1 ? "" : "s"},{" "}
        {countPageLayoutContainers(page)} container
        {countPageLayoutContainers(page) === 1 ? "" : "s"}.
      </p>
    </section>
  );
}
