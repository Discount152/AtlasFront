import Link from "next/link";
import { Container } from "./container";
import { Button } from "../ui/button";
import { cn } from "../../lib/cn";
import {
  resolveSiteHeaderNavigation,
  type SiteHeaderNavigationMode,
  type SiteHeaderPrimaryAction,
} from "../../lib/site-header-navigation";
import type { NavItem } from "../../types/global.types";

export type SiteHeaderProps = {
  siteName: string;
  navigationItems: readonly NavItem[];
  className?: string;
  navigationMode?: SiteHeaderNavigationMode;
  primaryAction?: SiteHeaderPrimaryAction;
};

export type {
  SiteHeaderNavigationMode,
  SiteHeaderPrimaryAction,
} from "../../lib/site-header-navigation";

function NavLink({ item }: { item: NavItem }) {
  const className =
    "rounded-md px-2 py-1 transition-colors hover:bg-surface-muted hover:text-foreground";

  if (item.external) {
    return (
      <a
        href={item.href}
        className={className}
        target="_blank"
        rel="noreferrer noopener"
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} className={className}>
      {item.label}
    </Link>
  );
}

export function SiteHeader({
  siteName,
  navigationItems,
  className,
  navigationMode = "default",
  primaryAction,
}: SiteHeaderProps) {
  const navigation = resolveSiteHeaderNavigation(navigationMode, primaryAction);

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
          {siteName}
        </Link>

        {navigation.showNavigation || navigation.showPrimaryAction ? (
          <div className="flex w-full flex-wrap items-center justify-between gap-3 sm:w-auto sm:justify-end">
            {navigation.showNavigation ? (
              <nav aria-label="Primary" className={navigation.navClassName}>
                <ul className={navigation.listClassName}>
                  {navigationItems.map((item) => (
                    <li key={item.href}>
                      <NavLink item={item} />
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            {navigation.showPrimaryAction && primaryAction ? (
              <Button href={primaryAction.href} variant="primary">
                {primaryAction.label}
              </Button>
            ) : null}
          </div>
        ) : null}
      </Container>
    </header>
  );
}
