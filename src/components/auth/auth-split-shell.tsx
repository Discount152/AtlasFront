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
  /** Short reassurance copy shown near the form on mobile; hides the full helper rail below 960px. */
  helperMobileSummary?: string;
  footer?: ReactNode;
  className?: string;
};

export function AuthSplitShell({
  siteName,
  brandHref = "/",
  routeSwitch,
  form,
  helper,
  helperMobileSummary,
  footer,
  className,
}: AuthSplitShellProps) {
  return (
    <div
      className={cn(
        "af-auth-page",
        helperMobileSummary && "af-auth-page--compact-helper-mobile",
        className,
      )}
    >
      <AuthHeader
        siteName={siteName}
        brandHref={brandHref}
        routeSwitch={routeSwitch}
      />
      <div className="af-auth-page-content">
        <div className="af-auth-grid">
          <div className="af-auth-form-slot">
            {helperMobileSummary ? (
              <p className="af-auth-mobile-summary">{helperMobileSummary}</p>
            ) : null}
            {form}
          </div>
          <div className="af-auth-helper-slot">{helper}</div>
        </div>
        {footer ? <footer className="af-auth-footer">{footer}</footer> : null}
      </div>
    </div>
  );
}
