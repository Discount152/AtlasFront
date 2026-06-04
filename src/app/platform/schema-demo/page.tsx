import { Container } from "@/components/layout/container";
import { BuilderMetadataDemoSummary } from "@/platform/builder/builder-metadata-demo-summary";
import { listPairedPlatformModuleTypes } from "@/platform/builder/platform-module-pairing";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { getSchemaDemoRenderPage } from "@/platform/schema/defaults/get-site-schema-default";
import { SchemaDefaultsDemoSummary } from "@/platform/schema/defaults/schema-defaults-demo-summary";
import { SiteSchemaDemoSummary } from "@/platform/schema/defaults/site-schema-demo-summary";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Schema render demo",
    description:
      "Internal scaffold proving SiteSchema collections, PageSchema defaults, registry rendering, and builder metadata.",
    pathname: "/platform/schema-demo",
  }),
  robots: { index: false, follow: false },
};

export default function PlatformSchemaDemoPage() {
  const registered = listPairedPlatformModuleTypes();
  const demoPage = getSchemaDemoRenderPage();

  return (
    <>
      <Container className="py-12 sm:py-16">
        <header className="max-w-3xl space-y-4 rounded-xl border border-border bg-surface-muted p-6">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            Platform scaffold — Sprint 116
          </p>
          <h1 className="text-3xl font-semibold text-foreground">
            Site schema + page collection demo
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            This route is not the wizard, not persistence, and not route generation.
            It renders the home page from a static{" "}
            <code className="font-normal text-foreground">SiteSchema</code> seed and
            documents page defaults and builder metadata. Framework-era static routes
            are unchanged.
          </p>
          <p className="text-xs text-muted-foreground">
            Paired render + builder types:{" "}
            {registered.join(", ") || "(none)"}. Excluded from sitemap.
          </p>
          <SiteSchemaDemoSummary />
          <SchemaDefaultsDemoSummary />
          <BuilderMetadataDemoSummary />
        </header>
      </Container>

      <SchemaPageRenderer page={demoPage} />
    </>
  );
}
