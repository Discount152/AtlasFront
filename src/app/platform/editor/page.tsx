import { Container } from "@/components/layout/container";
import { ReadOnlyEditorShell } from "@/platform/editor/read-only-editor-shell";
import { resolveEditorShellPagePreview } from "@/platform/editor/editor-shell-page-preview";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Editor shell (read-only)",
    description:
      "Read-only Atlas editor shell with layout tree, static seed preview, and builder panel models.",
    pathname: "/platform/editor",
  }),
  robots: { index: false, follow: false },
};

type PlatformEditorPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function PlatformEditorPage({
  searchParams,
}: PlatformEditorPageProps) {
  const params = await searchParams;
  const rawPage = params.page;
  const pageParam = Array.isArray(rawPage) ? rawPage[0] : rawPage;

  const preview = resolveEditorShellPagePreview(pageParam);

  return (
    <Container className="py-8 sm:py-12">
      <p className="mb-4 text-xs text-muted-foreground">
        Product workspace scaffold at{" "}
        <code className="rounded bg-surface-muted px-1">/platform/editor</code>{" "}
        (read-only layout tree, preview, panels).
        For primitive proofs use{" "}
        <a
          href="/platform/schema-demo"
          className="text-primary underline-offset-2 hover:underline"
        >
          /platform/schema-demo
        </a>
        .
      </p>
      <ReadOnlyEditorShell preview={preview} />
    </Container>
  );
}
