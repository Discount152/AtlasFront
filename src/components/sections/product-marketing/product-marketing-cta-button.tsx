import { Button } from "../../ui/button";
import { cn } from "../../../lib/cn";
import {
  ProductMarketingIconArrowRight,
  ProductMarketingIconMenuLines,
} from "./product-marketing-icons";
import type { ProductMarketingCta } from "./product-marketing.types";

function CtaIcon({ icon }: { icon: NonNullable<ProductMarketingCta["icon"]> }) {
  const className =
    "size-4 shrink-0 stroke-current [fill:none] [stroke-width:2] [stroke-linecap:round] [stroke-linejoin:round]";

  if (icon === "menu-lines") {
    return <ProductMarketingIconMenuLines className={className} />;
  }

  return <ProductMarketingIconArrowRight className={className} />;
}

export type ProductMarketingCtaButtonProps = {
  cta: ProductMarketingCta;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
};

const variantClassMap = {
  primary: "af-marketing-button--primary",
  ghost: "af-marketing-button--ghost",
  outline: "af-marketing-button--ghost",
} as const;

export function ProductMarketingCtaButton({
  cta,
  variant = "primary",
  className,
}: ProductMarketingCtaButtonProps) {
  const buttonVariant = variant === "primary" ? "primary" : "ghost";

  return (
    <Button
      href={cta.href}
      variant={buttonVariant}
      className={cn(
        "af-marketing-button",
        variantClassMap[variant],
        className,
      )}
    >
      {cta.label}
      {cta.icon ? <CtaIcon icon={cta.icon} /> : null}
    </Button>
  );
}
