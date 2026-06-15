import Link from "next/link";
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

/** Product-marketing header with brand mark and primary CTA. */
export function ProductMarketingHeader({
  siteName,
  navigationItems,
  primaryCta,
  signInHref,
  className,
}: ProductMarketingHeaderProps) {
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
      <Container
        size="marketing"
        className="flex min-h-[72px] flex-wrap items-center justify-between gap-4 py-3"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-[11px] text-lg font-semibold tracking-[-0.01em] text-foreground"
          aria-label={`${siteName} homepage`}
        >
          <BrandMark />
          <span>{siteName}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-[22px] text-sm font-medium text-muted-foreground md:flex">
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

        <div className="flex items-center gap-3">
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
            className="min-h-10 px-3.5 text-sm shadow-[0_18px_45px_rgba(34,145,111,0.22)]"
          />
        </div>
      </Container>
    </header>
  );
}
