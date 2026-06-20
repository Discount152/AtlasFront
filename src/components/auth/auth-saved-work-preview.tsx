import { cn } from "../../lib/cn";

export type AuthSavedWorkPreviewProps = {
  className?: string;
};

export function AuthSavedWorkPreview({ className }: AuthSavedWorkPreviewProps) {
  return (
    <div className={cn("af-auth-preview-card", className)} aria-hidden="true">
      <div className="af-auth-preview-toolbar">
        <span />
        <span />
        <span />
      </div>
      <div className="af-auth-preview-body">
        <div className="af-auth-preview-nav">
          <div className="af-auth-preview-logo" />
          <div className="af-auth-preview-nav-links">
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="af-auth-preview-hero">
          <div className="af-auth-preview-copy">
            <div className="af-auth-preview-kicker" />
            <div className="af-auth-preview-title-block" />
            <div className="af-auth-preview-line" />
            <div className="af-auth-preview-line af-auth-preview-line--short" />
          </div>
          <div className="af-auth-preview-art" />
        </div>
        <div className="af-auth-preview-sections">
          <div className="af-auth-preview-section" />
          <div className="af-auth-preview-section" />
          <div className="af-auth-preview-section" />
        </div>
      </div>
    </div>
  );
}
