import { Container } from "@/components/layout/container";
import { BuilderMetadataDemoSummary } from "@/platform/builder/builder-metadata-demo-summary";
import { listPairedPlatformModuleTypes } from "@/platform/builder/platform-module-pairing";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { SchemaPreviewShell } from "@/platform/rendering/schema-preview-shell";
import { resolveSchemaDemoPagePreview } from "@/platform/schema/defaults/schema-demo-page-preview";
import { SchemaDefaultsDemoSummary } from "@/platform/schema/defaults/schema-defaults-demo-summary";
import { SiteSchemaDemoSummary } from "@/platform/schema/defaults/site-schema-demo-summary";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Schema render demo",
    description:
      "Internal scaffold with read-only site preview shell, multi-page schema preview, and builder metadata.",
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
        <header className="max-w-3xl space-y-4 rounded-xl border border-dashed border-border bg-surface-muted/60 p-6">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            Platform scaffold — Sprint 118
          </p>
          <h1 className="text-2xl font-semibold text-foreground">
            Schema preview shell demo
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Developer reference for seed data, builder metadata, and site
            collection helpers. The framed preview below is the read-only site
            chrome — not the visual editor or a customer launch surface.
          </p>
          <p className="text-xs text-muted-foreground">
            Paired render + builder types:{" "}
            {registered.join(", ") || "(none)"}. Route excluded from sitemap.
          </p>
          <details className="rounded-lg border border-border bg-background text-sm">
            <summary className="cursor-pointer px-4 py-3 font-medium text-foreground">
              Seed &amp; metadata reference (read-only)
            </summary>
            <div className="space-y-4 border-t border-border px-4 py-4">
              <SiteSchemaDemoSummary />
              <SchemaDefaultsDemoSummary />
              <BuilderMetadataDemoSummary />
            </div>
          </details>
        </header>
      </Container>

      <SchemaPreviewShell
        site={preview.site}
        selectedPage={preview.page}
        selectedPageId={preview.selectedPageId}
        invalidPageMessage={preview.invalidPageMessage}
      >
        <SchemaPageRenderer page={preview.page} />
      </SchemaPreviewShell>
    </>
  );
}
