import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { AuthHeader } from "./auth-header";
import type { AuthRouteSwitchLink } from "./auth.types";

export type AuthSplitShellProps = {
  siteName: string;
  brandHref?: string;
  routeSwitch?: AuthRouteSwitchLink;
  form: ReactNode;
  helper: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function AuthSplitShell({
  siteName,
  brandHref = "/",
  routeSwitch,
  form,
  helper,
  footer,
  className,
}: AuthSplitShellProps) {
  return (
    <div className={cn("af-auth-page", className)}>
      <AuthHeader
        siteName={siteName}
        brandHref={brandHref}
        routeSwitch={routeSwitch}
      />
      <div className="af-auth-grid">
        <div className="af-auth-form-slot">{form}</div>
        <div className="af-auth-helper-slot">{helper}</div>
      </div>
      {footer ? <footer className="af-auth-footer">{footer}</footer> : null}
    </div>
  );
}
