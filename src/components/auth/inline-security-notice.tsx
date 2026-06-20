import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type InlineSecurityNoticeTone = "info" | "success" | "error";

export type InlineSecurityNoticeProps = {
  tone?: InlineSecurityNoticeTone;
  children: ReactNode;
  className?: string;
};

export function InlineSecurityNotice({
  tone = "info",
  children,
  className,
}: InlineSecurityNoticeProps) {
  return (
    <p
      className={cn(
        "af-auth-notice",
        tone === "success" && "af-auth-notice--success",
        tone === "error" && "af-auth-notice--error",
        className,
      )}
    >
      {children}
    </p>
  );
}
