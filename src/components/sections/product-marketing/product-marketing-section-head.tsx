import { cn } from "../../../lib/cn";
import { ProductMarketingKicker } from "./product-marketing-kicker";
import type { ProductMarketingSectionHead } from "./product-marketing.types";

export type ProductMarketingSectionHeadProps = ProductMarketingSectionHead & {
  titleId?: string;
  titleClassName?: string;
  className?: string;
  layout?: "split" | "stack";
};

/** Shared section intro: kicker, display title, optional trailing description. */
export function ProductMarketingSectionHead({
  kicker,
  title,
  description,
  titleId,
  titleClassName,
  className,
  layout = "split",
}: ProductMarketingSectionHeadProps) {
  const content = (
    <>
      <div className="space-y-3">
        {kicker ? <ProductMarketingKicker>{kicker}</ProductMarketingKicker> : null}
        <h2
          id={titleId}
          className={cn(
            "af-marketing-display-section text-balance font-semibold text-foreground",
            titleClassName,
          )}
        >
          {title}
        </h2>
      </div>
      {description ? (
        <p className="af-marketing-section-copy text-base leading-7 text-muted-foreground lg:text-lg">
          {description}
        </p>
      ) : null}
    </>
  );

  if (layout === "stack") {
    return <div className={cn("space-y-4", className)}>{content}</div>;
  }

  return (
    <div
      className={cn(
        "grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end",
        className,
      )}
    >
      {content}
    </div>
  );
}
