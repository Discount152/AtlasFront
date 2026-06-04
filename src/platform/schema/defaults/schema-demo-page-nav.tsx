import Link from "next/link";
import { cn } from "@/lib/cn";
import type { SiteSchema } from "@/platform/schema/site-schema";
import { listSitePageSummaries } from "@/platform/schema/defaults/site-page-collection";

const DEMO_PATH = "/platform/schema-demo";

export type SchemaDemoPageNavProps = {
  site: SiteSchema;
  selectedPageId: string;
};

/** Read-only preview links via `?page=` — not generated site routing. */
export function SchemaDemoPageNav({ site, selectedPageId }: SchemaDemoPageNavProps) {
  const pages = listSitePageSummaries(site);

  return (
    <nav
      className="space-y-2 rounded-lg border border-border bg-background px-4 py-3"
      aria-label="Schema demo page preview"
    >
      <p className="text-xs font-medium text-foreground">Preview pages (read-only)</p>
      <p className="text-xs text-muted-foreground">
        Uses query param <code className="text-foreground">?page=</code> with seed page
        ids only. Not the builder, not persistence, not live site routes.
      </p>
      <ul className="flex flex-wrap gap-2">
        {pages.map((page) => {
          const isHome = page.id === site.homePageId;
          const href = isHome
            ? DEMO_PATH
            : `${DEMO_PATH}?page=${encodeURIComponent(page.id)}`;
          const isActive = page.id === selectedPageId;

          return (
            <li key={page.id}>
              <Link
                href={href}
                className={cn(
                  "inline-flex rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-surface-muted text-muted-foreground hover:text-foreground",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {page.title}
                <span className="ml-1.5 font-normal text-muted-foreground">
                  ({page.id})
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
