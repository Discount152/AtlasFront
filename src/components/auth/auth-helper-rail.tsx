import { cn } from "../../lib/cn";
import type { AuthHelperRailContent, AuthProgressStep } from "./auth.types";
import { AuthProgressList } from "./auth-progress-list";
import { AuthSavedWorkPreview } from "./auth-saved-work-preview";
import { InlineSecurityNotice } from "./inline-security-notice";

export type AuthHelperRailProps = AuthHelperRailContent & {
  showPreview?: boolean;
  progressSteps?: readonly AuthProgressStep[];
  className?: string;
};

export function AuthHelperRail({
  kicker,
  title,
  description,
  workItems,
  footnote,
  showPreview = true,
  progressSteps,
  className,
}: AuthHelperRailProps) {
  return (
    <aside className={cn("af-auth-helper-rail", className)}>
      <div className="af-auth-helper-rail-main">
        <p className="af-auth-helper-kicker">{kicker}</p>
        <h2 className="af-auth-helper-title">{title}</h2>
        <p className="af-auth-helper-description">{description}</p>
        {showPreview ? <AuthSavedWorkPreview /> : null}
        {workItems && workItems.length > 0 ? (
          <ul className="af-auth-work-stack">
            {workItems.map((item) => (
              <li key={`${item.title}-${item.status}`} className="af-auth-work-item">
                <span className="af-auth-work-dot" aria-hidden="true" />
                <span className="af-auth-work-copy">
                  <strong>{item.title}</strong>
                  {item.description}
                </span>
                <span className="af-auth-work-status">{item.status}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {progressSteps && progressSteps.length > 0 ? (
          <AuthProgressList steps={progressSteps} />
        ) : null}
      </div>
      {footnote ? (
        <InlineSecurityNotice tone="info">{footnote}</InlineSecurityNotice>
      ) : null}
    </aside>
  );
}
