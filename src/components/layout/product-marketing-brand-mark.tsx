import { cn } from "../../lib/cn";

export type ProductMarketingBrandMarkProps = {
  className?: string;
};

/** Product-marketing brand mark — size and color follow preset header tokens. */
export function ProductMarketingBrandMark({
  className,
}: ProductMarketingBrandMarkProps) {
  return (
    <span
      className={cn("af-product-header-brand-mark", className)}
      aria-hidden="true"
    >
      <span className="af-product-header-brand-mark__line" />
      <span className="af-product-header-brand-mark__dot" />
    </span>
  );
}
