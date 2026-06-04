import { Container } from "@/components/layout/container";
import { BuilderMetadataDemoSummary } from "@/platform/builder/builder-metadata-demo-summary";
import { listPairedPlatformModuleTypes } from "@/platform/builder/platform-module-pairing";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { schemaDemoPage } from "@/platform/schema/demo-page-schema";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Schema render demo",
    description:
      "Internal scaffold proving multi-section PageSchema rendering via the platform registry. Not a finished self-service product.",
    pathname: "/platform/schema-demo",
  }),
  robots: { index: false, follow: false },
};

export default function PlatformSchemaDemoPage() {
  const registered = listPairedPlatformModuleTypes();

  return (
    <>
      <Container className="py-12 sm:py-16">
        <header className="max-w-3xl space-y-4 rounded-xl border border-border bg-surface-muted p-6">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
          Platform scaffold — Sprint 114
        </p>
        <h1 className="text-3xl font-semibold text-foreground">
          Schema render + builder metadata demo
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          This route is not the self-service editor, not persistence, and not a
          customer launch surface. It renders a multi-section{" "}
          <code className="text-foreground">PageSchema</code> and documents
          paired builder field metadata for future UI. Framework-era static routes
          are unchanged.
        </p>
        <p className="text-xs text-muted-foreground">
          Paired render + builder types:{" "}
          {registered.join(", ") || "(none)"}. Excluded from sitemap.
        </p>
        <BuilderMetadataDemoSummary />
      </header>
      </Container>

      <SchemaPageRenderer page={schemaDemoPage} />
    </>
  );
}
