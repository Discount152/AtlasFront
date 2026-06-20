import Link from "next/link";

import { ProductMarketingBrandLink } from "../layout/product-marketing-brand-link";
import { cn } from "../../lib/cn";
import type { AuthRouteSwitchLink } from "./auth.types";

export type AuthHeaderProps = {
  siteName: string;
  brandHref?: string;
  routeSwitch?: AuthRouteSwitchLink;
  className?: string;
};

export function AuthHeader({
  siteName,
  brandHref = "/",
  routeSwitch,
  className,
}: AuthHeaderProps) {
  return (
    <header className={cn("af-auth-header", className)}>
      <div className="af-product-header-frame">
        <div className="af-product-header-bar">
          <ProductMarketingBrandLink siteName={siteName} href={brandHref} />
          {routeSwitch ? (
            <Link href={routeSwitch.href} className="af-product-header-route-switch">
              {routeSwitch.prompt}{" "}
              <strong>{routeSwitch.label}</strong>
            </Link>
          ) : null}
        </div>
      </div>
    </header>
  );
}
