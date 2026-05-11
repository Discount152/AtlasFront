import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/cn";

type SiteFooterProps = {
  className?: string;
};

export function SiteFooter({ className }: SiteFooterProps) {
  return (
    <footer
      className={cn(
        "mt-auto border-t border-border bg-surface-muted/50",
        className,
      )}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}.{" "}
          {siteConfig.business.legalName}.
        </p>
        <p>
          <a
            href={`mailto:${siteConfig.business.email}`}
            className="text-foreground underline-offset-4 hover:underline"
          >
            {siteConfig.business.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
