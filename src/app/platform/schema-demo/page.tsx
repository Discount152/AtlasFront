import { Container } from "@/components/layout/container";
import { BuilderMetadataDemoSummary } from "@/platform/builder/builder-metadata-demo-summary";
import { listPairedPlatformModuleTypes } from "@/platform/builder/platform-module-pairing";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { SchemaDemoPageNav } from "@/platform/schema/defaults/schema-demo-page-nav";
import { resolveSchemaDemoPagePreview } from "@/platform/schema/defaults/schema-demo-page-preview";
import { SchemaDefaultsDemoSummary } from "@/platform/schema/defaults/schema-defaults-demo-summary";
import { SiteSchemaDemoSummary } from "@/platform/schema/defaults/site-schema-demo-summary";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Schema render demo",
    description:
      "Internal scaffold proving multi-page SiteSchema preview, registry rendering, and builder metadata.",
    pathname: "/platform/schema-demo",
  }),
  robots: { index: false, follow: false },
};

type PlatformSchemaDemoPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function PlatformSchemaDemoPage({
  searchParams,
}: PlatformSchemaDemoPageProps) {
  const params = await searchParams;
  const rawPage = params.page;
  const pageParam = Array.isArray(rawPage) ? rawPage[0] : rawPage;

  const preview = resolveSchemaDemoPagePreview(pageParam);
  const registered = listPairedPlatformModuleTypes();

  return (
    <>
      <Container className="py-12 sm:py-16">
        <header className="max-w-3xl space-y-4 rounded-xl border border-border bg-surface-muted p-6">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            Platform scaffold — Sprint 117
          </p>
          <h1 className="text-3xl font-semibold text-foreground">
            Site schema page preview demo
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Static seed data from <code className="text-foreground">SiteSchema</code>.
            Page preview uses read-only query navigation — not a live router, not the
            visual editor, and not published output. Framework-era static routes are
            unchanged.
          </p>
          {preview.invalidPageMessage ? (
            <p
              className="rounded-lg border border-dashed border-border bg-background px-4 py-3 text-sm text-muted-foreground"
              role="status"
            >
              {preview.invalidPageMessage}
            </p>
          ) : null}
          <p className="text-xs text-muted-foreground">
            Previewing page{" "}
            <code className="text-foreground">{preview.selectedPageId}</code>
            {preview.requestedPageId &&
            preview.requestedPageId !== preview.selectedPageId
              ? ` (requested ${preview.requestedPageId})`
              : null}
            . Paired render + builder types:{" "}
            {registered.join(", ") || "(none)"}. Excluded from sitemap.
          </p>
          <SchemaDemoPageNav
            site={preview.site}
            selectedPageId={preview.selectedPageId}
          />
          <SiteSchemaDemoSummary />
          <SchemaDefaultsDemoSummary />
          <BuilderMetadataDemoSummary />
        </header>
      </Container>

      <SchemaPageRenderer page={preview.page} />
    </>
  );
}
