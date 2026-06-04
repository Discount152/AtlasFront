import { Container } from "@/components/layout/container";
import { SchemaPageRenderer } from "@/platform/rendering/schema-page-renderer";
import { listRenderModules } from "@/platform/registry/render-registry";
import { schemaDemoPage } from "@/platform/schema/demo-page-schema";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Schema render demo",
    description:
      "Internal scaffold proving PageSchema rendering via the platform registry. Not a finished self-service product.",
    pathname: "/platform/schema-demo",
  }),
  robots: { index: false, follow: false },
};

export default function PlatformSchemaDemoPage() {
  const registered = listRenderModules();

  return (
    <Container className="space-y-10 py-12 sm:py-16">
      <header className="max-w-3xl space-y-4 rounded-xl border border-border bg-surface-muted p-6">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">
          Platform scaffold — Sprint 112
        </p>
        <h1 className="text-3xl font-semibold text-foreground">
          Schema-driven page render demo
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          This route is not the self-service editor, not persistence, and not a
          customer launch surface. It proves that structured{" "}
          <code className="text-foreground">PageSchema</code> data can render
          through a registry using existing AtlasFront section components.
          Framework-era static routes are unchanged.
        </p>
        <p className="text-xs text-muted-foreground">
          Registered types:{" "}
          {registered.map((m) => m.type).join(", ") || "(none)"}. Excluded from
          sitemap.
        </p>
      </header>

      <SchemaPageRenderer page={schemaDemoPage} />
    </Container>
  );
}
