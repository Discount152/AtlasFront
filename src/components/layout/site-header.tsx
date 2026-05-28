import Link from "next/link";
import { navigationItems } from "@/config/navigation.config";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/cn";

type SiteHeaderProps = {
  className?: string;
};

export function SiteHeader({ className }: SiteHeaderProps) {
  return (
    <header
      className={cn(
        "border-b border-border bg-surface/80 backdrop-blur supports-[backdrop-filter]:bg-surface/60",
        className,
      )}
    >
      <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-foreground"
        >
          {siteConfig.name}
        </Link>
        <nav aria-label="Primary" className="w-full sm:w-auto">
          <ul className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground sm:gap-4">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-2 py-1 transition-colors hover:bg-surface-muted hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
