import {
  countPageLayoutContainers,
  countPageLayoutZones,
  getPageLayoutZones,
  pageUsesExplicitLayout,
} from "@/platform/schema/layout-helpers";
import type { PageSchema } from "@/platform/schema/page-schema";

export type PageLayoutDemoSummaryProps = {
  page: PageSchema;
  pageTitle: string;
};

/** Read-only layout structure reference — not a layout editor. */
export function PageLayoutDemoSummary({
  page,
  pageTitle,
}: PageLayoutDemoSummaryProps) {
  const explicit = pageUsesExplicitLayout(page);
  const zones = getPageLayoutZones(page);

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
        {explicit
          ? "explicit layout zones in schema"
          : "flat sections[] with implicit main zone"}
        . Metadata only; no drag-and-drop or layout engine.
      </p>
      <ul className="mt-2 space-y-2">
        {zones.map((zone) => (
          <li key={zone.id} className="rounded-md border border-border/80 bg-background px-3 py-2">
            <p className="font-medium text-foreground">
              {zone.label}{" "}
              <span className="font-normal text-muted-foreground">
                ({zone.type})
              </span>
            </p>
            <p className="font-mono text-[10px] text-muted-foreground">
              {zone.id} · {zone.containers.length} container
              {zone.containers.length === 1 ? "" : "s"}
            </p>
            <ul className="mt-1 space-y-1 pl-2">
              {zone.containers.map((container) => (
                <li
                  key={container.id}
                  className="text-muted-foreground"
                >
                  {container.label ?? container.id} — {container.type} —{" "}
                  {container.sectionIds.length} section id
                  {container.sectionIds.length === 1 ? "" : "s"}:{" "}
                  {container.sectionIds.join(", ")}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[10px] text-muted-foreground">
        Totals: {countPageLayoutZones(page)} zone
        {countPageLayoutZones(page) === 1 ? "" : "s"},{" "}
        {countPageLayoutContainers(page)} container
        {countPageLayoutContainers(page) === 1 ? "" : "s"},{" "}
        {page.sections.length} flat section
        {page.sections.length === 1 ? "" : "s"}.
      </p>
    </section>
  );
}
