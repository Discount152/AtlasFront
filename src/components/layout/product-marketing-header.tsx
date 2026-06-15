"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Container } from "./container";
import { cn } from "../../lib/cn";
import { ProductMarketingCtaButton } from "../sections/product-marketing/product-marketing-cta-button";
import type { ProductMarketingCta } from "../sections/product-marketing/product-marketing.types";
import type { NavItem } from "../../types/global.types";

export type ProductMarketingHeaderProps = {
  siteName: string;
  navigationItems: readonly NavItem[];
  primaryCta: ProductMarketingCta;
  signInHref?: string;
  className?: string;
};

function BrandMark() {
  return (
    <span
      className="relative size-[34px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-marketing-accent to-[oklch(58%_0.13_235)] shadow-[0_10px_28px_rgba(33,143,112,0.22)]"
      aria-hidden="true"
    >
      <span className="absolute left-2 top-[10px] h-1 w-[17px] rounded-full bg-white/85" />
      <span className="absolute bottom-[7px] right-[7px] size-[10px] rounded-full bg-white/85" />
    </span>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-5 stroke-current [fill:none] [stroke-width:2] [stroke-linecap:round]"
    >
      {open ? (
        <>
          <path d="M6 6l12 12M18 6 6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </>
      )}
    </svg>
  );
}

/** Product-marketing header with brand mark, mobile menu, and primary CTA. */
export function ProductMarketingHeader({
  siteName,
  navigationItems,
  primaryCta,
  signInHref,
  className,
}: ProductMarketingHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileNavId = useId();
  const headerCta = {
    ...primaryCta,
    icon: primaryCta.icon ?? "arrow-right",
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-[18px]",
        className,
      )}
    >
      <Container size="marketing" className="py-3">
        <div className="flex min-h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-[11px] text-lg font-semibold tracking-[-0.01em] text-foreground"
            aria-label={`${siteName} homepage`}
          >
            <BrandMark />
            <span>{siteName}</span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface-muted md:hidden"
              aria-expanded={menuOpen}
              aria-controls={mobileNavId}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">
                {menuOpen ? "Close menu" : "Open menu"}
              </span>
              <MenuIcon open={menuOpen} />
            </button>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-[22px] text-sm font-medium text-muted-foreground md:flex"
            >
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-10 items-center transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {signInHref ? (
              <Link
                href={signInHref}
                className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex sm:min-h-10 sm:items-center"
              >
                Sign in
              </Link>
            ) : null}

            <ProductMarketingCtaButton
              cta={headerCta}
              variant="primary"
              className="min-h-10 px-3.5 text-sm"
            />
          </div>
        </div>

        <nav
          id={mobileNavId}
          aria-label="Mobile primary"
          className={cn(
            "grid gap-1 border-t border-border/70 pt-3 pb-1 md:hidden",
            menuOpen ? "block" : "hidden",
          )}
        >
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-10 items-center rounded-md px-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
