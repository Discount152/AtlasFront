import Link from "next/link";
import { footerExploreLinks, footerLegalLinks } from "@/config/footer.config";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/layout/container";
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
      <Container className="flex flex-col gap-6 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}.{" "}
            {siteConfig.business.legalName}.
          </p>
          <p className="text-sm text-muted-foreground">
            <a
              href={`mailto:${siteConfig.business.email}`}
              className="text-foreground underline-offset-4 hover:underline"
            >
              {siteConfig.business.email}
            </a>
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-medium text-foreground">Explore</span>
            {footerExploreLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <span className="hidden text-border sm:inline" aria-hidden>
            |
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-medium text-foreground">Legal</span>
            {footerLegalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </Container>
    </footer>
  );
}
