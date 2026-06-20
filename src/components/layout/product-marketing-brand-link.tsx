import Link from "next/link";

import { cn } from "../../lib/cn";
import { ProductMarketingBrandMark } from "./product-marketing-brand-mark";

export type ProductMarketingBrandLinkProps = {
  siteName: string;
  href?: string;
  className?: string;
};

/** Shared product-marketing brand row — mark + site name using homepage defaults. */
export function ProductMarketingBrandLink({
  siteName,
  href = "/",
  className,
}: ProductMarketingBrandLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "af-product-header-brand inline-flex shrink-0 items-center gap-[11px] text-lg font-semibold tracking-[-0.01em] text-foreground no-underline",
        className,
      )}
      aria-label={`${siteName} homepage`}
    >
      <ProductMarketingBrandMark />
      <span>{siteName}</span>
    </Link>
  );
}
