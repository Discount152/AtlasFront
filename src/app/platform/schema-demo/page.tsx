import { Container } from "@/components/layout/container";
import { BuilderMetadataDemoSummary } from "@/platform/builder/builder-metadata-demo-summary";
import { listPairedPlatformModuleTypes } from "@/platform/builder/platform-module-pairing";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { getSchemaDemoRenderPage } from "@/platform/schema/defaults/get-page-schema-default";
import { SchemaDefaultsDemoSummary } from "@/platform/schema/defaults/schema-defaults-demo-summary";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Schema render demo",
    description:
      "Internal scaffold proving PageSchema defaults, registry rendering, and builder metadata. Not a finished self-service product.",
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
            Platform scaffold — Sprint 115
          </p>
          <h1 className="text-3xl font-semibold text-foreground">
            Schema defaults + render demo
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            This route is not the wizard, not the editor, and not persistence. It
            renders a static default <code className="text-foreground">PageSchema</code>{" "}
            seed and documents paired builder metadata. Framework-era static routes
            are unchanged.
          </p>
          <p className="text-xs text-muted-foreground">
            Paired render + builder types:{" "}
            {registered.join(", ") || "(none)"}. Excluded from sitemap.
          </p>
          <SchemaDefaultsDemoSummary />
          <BuilderMetadataDemoSummary />
        </header>
      </Container>

      <SchemaPageRenderer page={demoPage} />
    </>
  );
}
