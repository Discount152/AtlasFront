import Link from "next/link";
import { cn } from "../../lib/cn";
import type { AuthRouteSwitchLink } from "./auth.types";

export type AuthHeaderProps = {
  siteName: string;
  brandHref?: string;
  routeSwitch?: AuthRouteSwitchLink;
  className?: string;
};

function AuthBrandMark() {
  return (
    <span className="af-auth-brand-mark" aria-hidden="true">
      <span className="af-auth-brand-mark-line" />
      <span className="af-auth-brand-mark-dot" />
    </span>
  );
}

export function AuthHeader({
  siteName,
  brandHref = "/",
  routeSwitch,
  className,
}: AuthHeaderProps) {
  return (
    <header className={cn("af-auth-header", className)}>
      <Link href={brandHref} className="af-auth-brand">
        <AuthBrandMark />
        <span>{siteName}</span>
      </Link>
      {routeSwitch ? (
        <Link href={routeSwitch.href} className="af-auth-header-link">
          {routeSwitch.prompt}{" "}
          <strong>{routeSwitch.label}</strong>
        </Link>
      ) : null}
    </header>
  );
}
